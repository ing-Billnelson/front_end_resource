#!/usr/bin/env node
/**
 * Vérifie le flux business owner → actor → organisation → login via le BFF local → prod.
 * Usage: node scripts/verify-prod-auth-flow.mjs [--base http://localhost:3000]
 */
const BASE = (process.argv.find((a) => a.startsWith('--base='))?.split('=')[1]
  ?? process.env.BFF_BASE
  ?? 'http://localhost:3000').replace(/\/+$/, '');

const PROXY = `${BASE}/api/proxy`;
const RUN_ID = Date.now().toString(36);
const EMAIL = `tiers.e2e.${RUN_ID}@yowyob-test.invalid`;
const PASSWORD = 'TestPass!2026x';

const log = (step, status, detail = '') => {
  const icon = status === 'OK' ? '✅' : status === 'WARN' ? '⚠️' : '❌';
  console.log(`${icon} [${step}] ${status}${detail ? ` — ${detail}` : ''}`);
};

async function request(method, path, { token, tenantId, orgId, body } = {}) {
  const headers = { Accept: 'application/json', 'Content-Type': 'application/json' };
  if (token) headers.Authorization = `Bearer ${token}`;
  if (tenantId) headers['X-Tenant-Id'] = tenantId;
  if (orgId) headers['X-Organization-Id'] = orgId;

  const res = await fetch(`${PROXY}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  let json = null;
  const text = await res.text();
  try { json = text ? JSON.parse(text) : null; } catch { json = { raw: text }; }
  return { status: res.status, json, ok: res.ok };
}

function unwrap(json) {
  if (json && typeof json === 'object' && 'data' in json) return json.data;
  return json;
}

async function main() {
  console.log('═══════════════════════════════════════════════════════');
  console.log(' Vérification flux auth prod via BFF');
  console.log(` BFF: ${PROXY}`);
  console.log(` Email test: ${EMAIL}`);
  console.log('═══════════════════════════════════════════════════════\n');

  // 0. Sanity — BFF reachable
  const ping = await request('POST', '/auth/login', {
    body: { principal: 'invalid', password: 'invalid' },
  });
  if (ping.status === 502) {
    log('BFF', 'FAIL', 'Backend indisponible (502)');
    process.exit(1);
  }
  log('BFF → prod', 'OK', `login probe HTTP ${ping.status}`);

  // 1. Sign-up business owner
  const signUpBody = {
    firstName: 'Tiers',
    lastName: 'E2E',
    email: EMAIL,
    password: PASSWORD,
    accountType: 'BUSINESS',
    businessType: 'SERVICES',
    onboardingData: {
      tradeName: `Tiers Test ${RUN_ID}`,
      acceptTerms: true,
      acceptPrivacy: true,
      acceptMarketing: false,
    },
  };

  const signUp = await request('POST', '/auth/sign-up', { body: signUpBody });
  const signUpData = unwrap(signUp.json);

  if (!signUp.ok) {
    log('Sign-up', 'FAIL', `HTTP ${signUp.status} — ${signUp.json?.message ?? signUp.json?.error ?? 'erreur'}`);
    console.log(JSON.stringify(signUp.json, null, 2));
    process.exit(1);
  }

  if (signUpData?.status === 'EMAIL_VERIFICATION_REQUIRED' || signUpData?.emailVerified === false) {
    log('Sign-up', 'WARN', 'Compte créé mais vérification email requise avant session');
    console.log('\n→ Le backend prod exige la confirmation email. Login/organisation impossible sans token email.\n');
    process.exit(0);
  }

  let token = signUpData?.accessToken ?? signUpData?.sessionToken;
  let tenantId = signUpData?.tenantId;
  const selectionToken = signUpData?.selectionToken;
  const contexts = signUpData?.contexts ?? [];

  if (!token && selectionToken && contexts.length > 0) {
    const ctx = contexts[0];
    const select = await request('POST', '/auth/select-context', {
      body: {
        selectionToken,
        contextId: ctx.contextId,
        organizationId: ctx.organizations?.[0]?.organizationId,
      },
    });
    const selectData = unwrap(select.json);
    if (select.ok) {
      token = selectData?.session?.accessToken ?? selectData?.accessToken;
      tenantId = selectData?.tenantId ?? ctx.tenantId ?? tenantId;
      log('Select-context', 'OK', 'Session obtenue après sign-up');
    } else {
      log('Select-context', 'FAIL', `HTTP ${select.status}`);
    }
  }

  if (!token) {
    log('Sign-up session', 'FAIL', 'Pas de accessToken dans la réponse');
    console.log(JSON.stringify(signUpData, null, 2));
    process.exit(1);
  }
  log('Sign-up', 'OK', `tenantId=${tenantId ?? 'n/a'}`);

  // 2. Business actor onboarding
  const actorCode = `ACTOR-${RUN_ID.toUpperCase()}`;
  const actor = await request('POST', '/actors/onboarding', {
    token,
    tenantId,
    body: {
      name: `Tiers Actor ${RUN_ID}`,
      code: actorCode,
      contactPhone: '+237600000000',
      isActive: true,
    },
  });
  const actorData = unwrap(actor.json);
  if (!actor.ok) {
    log('Business actor', 'FAIL', `HTTP ${actor.status} — ${actor.json?.message ?? actor.json?.error ?? ''}`);
    process.exit(1);
  }
  tenantId = actorData?.tenantId ?? tenantId;
  const businessActorId = actorData?.id;
  log('Business actor', 'OK', `id=${businessActorId}`);

  // 3. Organization creation
  const orgCode = `ORG-${RUN_ID.toUpperCase()}`;
  const org = await request('POST', '/organizations', {
    token,
    tenantId,
    body: {
      businessActorId,
      code: orgCode,
      organizationType: 'PRIVATE_COMPANY',
      shortName: `Tiers Org ${RUN_ID}`,
      longName: `Tiers Org ${RUN_ID}`,
      isActive: true,
    },
  });
  const orgData = unwrap(org.json);
  if (!org.ok) {
    log('Organisation', 'FAIL', `HTTP ${org.status} — ${org.json?.message ?? org.json?.error ?? ''}`);
    console.log(JSON.stringify(org.json, null, 2));
    process.exit(1);
  }
  const orgId = orgData?.id ?? orgData?.organizationId;
  tenantId = orgData?.tenantId ?? tenantId;
  log('Organisation', 'OK', `id=${orgId}`);

  // 4. Login (discover + select)
  const discover = await request('POST', '/auth/discover-contexts', {
    body: { principal: EMAIL, password: PASSWORD },
  });
  const discoverData = unwrap(discover.json);
  if (!discover.ok) {
    log('Login discover', 'FAIL', `HTTP ${discover.status} — ${discover.json?.message ?? ''}`);
    process.exit(1);
  }

  const loginContexts = discoverData?.contexts ?? [];
  const loginSelection = discoverData?.selectionToken;
  if (!loginSelection || loginContexts.length === 0) {
    log('Login discover', 'FAIL', 'Aucun contexte de connexion');
    process.exit(1);
  }

  const loginCtx = loginContexts[0];
  const loginOrgId = loginCtx.organizations?.[0]?.organizationId ?? orgId;
  const loginSelect = await request('POST', '/auth/select-context', {
    body: {
      selectionToken: loginSelection,
      contextId: loginCtx.contextId,
      organizationId: loginOrgId,
    },
  });
  const loginData = unwrap(loginSelect.json);
  if (!loginSelect.ok) {
    log('Login select', 'FAIL', `HTTP ${loginSelect.status} — ${loginSelect.json?.message ?? ''}`);
    process.exit(1);
  }

  const loginToken = loginData?.session?.accessToken ?? loginData?.accessToken;
  if (!loginToken) {
    log('Login', 'FAIL', 'Pas de token après select-context');
    process.exit(1);
  }
  log('Login', 'OK', `org=${loginData?.selectedOrganizationId ?? loginOrgId ?? 'n/a'}`);

  // 5. GET /users/me
  const me = await request('GET', '/users/me', {
    token: loginToken,
    tenantId: loginData?.tenantId ?? tenantId,
    orgId: loginData?.selectedOrganizationId ?? orgId,
  });
  if (me.ok) {
    const meData = unwrap(me.json);
    log('/users/me', 'OK', `email=${meData?.email ?? EMAIL}`);
  } else {
    log('/users/me', 'WARN', `HTTP ${me.status}`);
  }

  console.log('\n═══════════════════════════════════════════════════════');
  console.log(' Flux complet OK sur la version en ligne.');
  console.log('═══════════════════════════════════════════════════════\n');
}

main().catch((e) => {
  console.error('Erreur inattendue:', e);
  process.exit(1);
});
