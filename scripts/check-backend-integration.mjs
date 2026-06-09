#!/usr/bin/env node
/**
 * Analyse statique des écarts entre le frontend RT-ComOps et le contrat backend
 * (auth → organisation → rôles → employés).
 *
 * Usage:
 *   node scripts/check-backend-integration.mjs
 *   node scripts/check-backend-integration.mjs --json
 */
import { readFileSync, existsSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const CONTRACT_PATH = join(ROOT, 'docs/backend-integration/backend-contract.json');
const JSON_OUT = process.argv.includes('--json');

function read(path) {
  try {
    return readFileSync(path, 'utf8');
  } catch {
    return '';
  }
}

function walk(dir, acc = []) {
  if (!existsSync(dir)) return acc;
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) {
      if (name === 'node_modules' || name === '.next' || name === '.git') continue;
      walk(p, acc);
    } else if (/\.(tsx?|jsx?)$/.test(name)) {
      acc.push(p);
    }
  }
  return acc;
}

function rel(p) {
  return relative(ROOT, p);
}

const contract = JSON.parse(read(CONTRACT_PATH));
const sourceFiles = walk(join(ROOT, 'lib')).concat(walk(join(ROOT, 'app'))).concat(walk(join(ROOT, 'components')));
const corpus = sourceFiles.map((f) => ({ path: f, rel: rel(f), text: read(f) })).filter((f) => f.text);

const findings = [];
const ok = [];

function add(severity, category, message, refs = []) {
  findings.push({ severity, category, message, refs });
}

function pass(message, refs = []) {
  ok.push({ message, refs });
}

// ── Env ─────────────────────────────────────────────────────────────────────
const envLocal = read(join(ROOT, '.env.local'));
const envExample = read(join(ROOT, '.env.local.example'));
if (envLocal.includes('test-client') && !envLocal.includes('dev-platform-backend')) {
  add('error', 'config', 'CLIENT_ID/API_KEY pointent test-client alors que le backend local utilise dev-platform-backend / dev-api-key.', ['.env.local']);
} else if (envLocal.includes('dev-platform-backend')) {
  pass('Credentials client alignés sur le bootstrap local.', ['.env.local']);
}
if (!envExample) {
  add('warn', 'config', 'Fichier .env.local.example absent — documenter NEXT_PUBLIC_AUTH_CLIENT_* pour les agents.', []);
}

// ── Headers OpenAPI ─────────────────────────────────────────────────────────
const openApiCore = corpus.find((f) => f.rel === 'lib/core/OpenAPI.ts')?.text ?? '';
// Detect old pattern where organizationId was wrongly used for X-Tenant-Id
const tenantIdBug =
  openApiCore.includes("headers['X-Tenant-ID'] = tenantId") ||
  openApiCore.includes("headers['X-Tenant-Id'] = getStoredOrganizationId") ||
  (openApiCore.includes("X-Tenant-Id") && openApiCore.includes("getStoredOrganizationId") && !openApiCore.includes("X-Organization-Id"));
if (tenantIdBug) {
  add('error', 'headers', 'OpenAPI.ts injecte organizationId dans X-Tenant-Id au lieu de X-Organization-Id (+ X-Tenant-Id séparé).', ['lib/core/OpenAPI.ts']);
}
if (!openApiCore.includes('X-Organization-Id')) {
  add('error', 'headers', 'X-Organization-Id absent des headers globaux OpenAPI — requis pour /api/employees et souscriptions services.', ['lib/core/OpenAPI.ts']);
}

// ── resolve-org ─────────────────────────────────────────────────────────────
const resolveOrg = corpus.find((f) => f.rel === 'lib/auth/resolve-org.ts')?.text ?? '';
if (resolveOrg.includes('me?.tenantId')) {
  add('warn', 'auth', 'resolve-org.ts peut utiliser tenantId comme organizationId — risque de 403 sur routes scopées org.', ['lib/auth/resolve-org.ts']);
}
if (!resolveOrg.includes('tenantId')) {
  add('warn', 'auth', 'Le store ne persiste pas tenantId — X-Tenant-Id peut manquer après sign-up.', ['lib/stores/auth.store.ts', 'lib/auth/resolve-org.ts']);
}

// ── Par étape du flux ───────────────────────────────────────────────────────
for (const step of contract.flowSteps) {
  const targets = step.frontendTargets ?? [];
  const hasImplementation = targets.some((t) => {
    const file = t.split(':')[0];
    return corpus.some((f) => f.rel === file || f.rel.endsWith('/' + file));
  });

  if (targets.length === 0) {
    add('warn', 'coverage', `Aucune cible frontend pour l'étape « ${step.id} » (${step.method} ${step.path}).`, []);
    continue;
  }

  if (!hasImplementation) {
    add('error', 'coverage', `Étape « ${step.id} » sans fichier cible trouvé.`, targets);
  }

  for (const target of targets) {
    const [file, symbol] = target.split(':');
    const src = corpus.find((f) => f.rel === file)?.text;
    if (!src) {
      add('error', 'coverage', `Fichier manquant: ${file}`, [target]);
      continue;
    }

    // champs recommandés
    for (const field of step.recommendedFields ?? []) {
      if (!src.includes(field)) {
        add('info', 'fields', `[${step.id}] champ backend « ${field} » non référencé dans ${target}.`, [file]);
      }
    }

    // mauvais endpoints
    for (const wrong of step.wrongEndpoints ?? []) {
      if (src.includes(wrong)) {
        add('error', 'endpoint', `[${step.id}] utilise ${wrong} au lieu de ${step.path}.`, [file]);
      }
    }
  }

  // endpoints corrects dans lib/api ou services (replace path params with common patterns)
  const pathFragment = step.path
    .replace(/\{[^}]+Id\}/g, '')   // remove any {*Id} path param
    .replace(/\{[^}]+\}/g, '')     // remove remaining {params}
    .replace(/\/\//g, '/')
    .replace(/\/$/, '');
  const anyHit = corpus.some((f) => f.text.includes(pathFragment));
  if (!anyHit && step.id !== 'identity-onboarding' && step.id !== 'create-employee-actor' && step.id !== 'register-employee-user') {
    add('warn', 'endpoint', `Aucune référence textuelle à ${step.path} dans le code.`, []);
  } else if (anyHit) {
    pass(`Endpoint ${step.path} référencé.`, []);
  }
}

// ── Sign-up incomplet ───────────────────────────────────────────────────────
const registerUser = corpus.find((f) => f.rel === 'lib/api.ts')?.text ?? '';
for (const f of ['username', 'phoneNumber', 'onboardingData']) {
  if (!registerUser.includes(f)) {
    add('info', 'fields', `registerUser n'envoie pas « ${f} » au sign-up.`, ['lib/api.ts']);
  }
}
if (registerUser.includes("accountType: 'BUSINESS'")) {
  pass('registerUser envoie accountType BUSINESS.', ['lib/api.ts']);
}

// ── Onboarding forms ────────────────────────────────────────────────────────
const onboarding = corpus.find((f) => f.rel === 'app/onboarding/page.tsx')?.text ?? '';
const actorFields = ['niu', 'tradeRegistryNumber', 'qualifications', 'paymentMethods', 'type', 'role'];
for (const f of actorFields) {
  if (!onboarding.includes(f)) {
    add('info', 'fields', `Formulaire onboarding acteur sans « ${f} ».`, ['app/onboarding/page.tsx']);
  }
}
const orgFields = ['organizationType', 'taxNumber', 'capitalShare', 'legalForm', 'websiteUrl'];
for (const f of orgFields) {
  if (!onboarding.includes(f)) {
    add('info', 'fields', `Formulaire onboarding org sans « ${f} » (utilise peut-être un alias).`, ['app/onboarding/page.tsx']);
  }
}
if (onboarding.includes("service: values.serviceType || 'GENERAL'")) {
  add('warn', 'fields', "Création org utilise service: GENERAL — le backend attend organizationType (ex. PRIVATE_COMPANY).", ['app/onboarding/page.tsx']);
}
if (!onboarding.includes('subscribe') && !onboarding.includes('HRM')) {
  add('warn', 'flow', 'Onboarding ne souscrit pas le service HRM après création org.', ['app/onboarding/page.tsx']);
}

// ── EmployeesRolesService ───────────────────────────────────────────────────
const empSvc = corpus.find((f) => f.rel === 'lib/services/EmployeesRolesService.ts')?.text ?? '';
if (empSvc.includes('AdministrationControllerService.createRole1')) {
  add('error', 'endpoint', 'createRole passe par /api/administration/roles — utiliser RoleControllerService.createRole (/api/roles).', ['lib/services/EmployeesRolesService.ts']);
}
if (empSvc.includes('AdministrationControllerService.listRoles1')) {
  add('error', 'endpoint', 'getRoles passe par administration — pour les employés utiliser GET /api/employees/roles.', ['lib/services/EmployeesRolesService.ts']);
}
if (!empSvc.includes('createActor') && !empSvc.includes('/api/actors') && !empSvc.includes('/auth/register')) {
  add('error', 'flow', 'Aucun pré-enregistrement acteur+user avant inviteEmployee.', ['lib/services/EmployeesRolesService.ts']);
}

// ── inviteEmployee api.ts ───────────────────────────────────────────────────
const apiTs = corpus.find((f) => f.rel === 'lib/api.ts')?.text ?? '';
if (apiTs.includes("apiRequest<any>('/employees/invite'")) {
  if (!apiTs.includes('organizationId')) {
    add('error', 'endpoint', 'inviteEmployee dans api.ts sans query organizationId.', ['lib/api.ts']);
  }
}
if (apiTs.includes("safeFetchList<any>('/employees')")) {
  if (!apiTs.includes('organizationId')) {
    add('warn', 'endpoint', 'getEmployees dans api.ts sans organizationId en query.', ['lib/api.ts']);
  }
}

// ── HRM page ────────────────────────────────────────────────────────────────
const hrmPage = corpus.find((f) => f.rel === 'app/(dashboard)/hrm/employees/page.tsx')?.text ?? '';
if (hrmPage.includes("inviteEmployee({ email })")) {
  add('error', 'fields', 'Page HRM invite avec email seul — roleId et agencyId requis pour un flux complet.', ['app/(dashboard)/hrm/employees/page.tsx']);
}

// ── Register after sign-up ──────────────────────────────────────────────────
const loginModal = corpus.find((f) => f.rel === 'components/landing/login-modal.tsx')?.text ?? '';
if (loginModal.includes('Vous pouvez maintenant vous connecter') && !loginModal.includes('accessToken')) {
  add('warn', 'auth', 'Sign-up ne stocke pas le accessToken retourné — l’utilisateur doit se reconnecter manuellement.', ['components/landing/login-modal.tsx']);
}

// ── auth store tenantId ─────────────────────────────────────────────────────
const authStore = corpus.find((f) => f.rel === 'lib/stores/auth.store.ts')?.text ?? '';
if (!authStore.includes('tenantId')) {
  add('error', 'auth', 'Auth store sans tenantId — X-Tenant-Id manquant sur les appels authentifiés.', ['lib/stores/auth.store.ts']);
}

// ── Rapport ─────────────────────────────────────────────────────────────────
const summary = {
  generatedAt: new Date().toISOString(),
  contractVersion: contract.version,
  totals: {
    errors: findings.filter((f) => f.severity === 'error').length,
    warnings: findings.filter((f) => f.severity === 'warn').length,
    info: findings.filter((f) => f.severity === 'info').length,
    ok: ok.length,
  },
  findings,
  ok,
};

if (JSON_OUT) {
  console.log(JSON.stringify(summary, null, 2));
  process.exit(summary.totals.errors > 0 ? 1 : 0);
}

console.log('═══════════════════════════════════════════════════════════');
console.log(' RT-ComOps ↔ KSM Kernel — analyse d’intégration backend');
console.log(` Contrat: ${CONTRACT_PATH}`);
console.log('═══════════════════════════════════════════════════════════\n');
console.log(`✅ OK        : ${summary.totals.ok}`);
console.log(`❌ Erreurs   : ${summary.totals.errors}`);
console.log(`⚠️  Avertiss. : ${summary.totals.warnings}`);
console.log(`ℹ️  Info      : ${summary.totals.info}\n`);

const order = ['error', 'warn', 'info'];
for (const sev of order) {
  const group = findings.filter((f) => f.severity === sev);
  if (!group.length) continue;
  const icon = sev === 'error' ? '❌' : sev === 'warn' ? '⚠️ ' : 'ℹ️ ';
  console.log(`── ${icon} ${sev.toUpperCase()} (${group.length}) ──`);
  for (const f of group) {
    console.log(`  • [${f.category}] ${f.message}`);
    if (f.refs?.length) console.log(`    → ${f.refs.join(', ')}`);
  }
  console.log('');
}

console.log('── Référence backend validée (curl) ──');
console.log(`  ${contract.backendRepo}/scripts/curl-business-owner-flow.sh`);
console.log('\nRelancer: node scripts/check-backend-integration.mjs\n');

process.exit(summary.totals.errors > 0 ? 1 : 0);
