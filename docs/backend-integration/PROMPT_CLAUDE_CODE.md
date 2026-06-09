# Prompt à donner à Claude Code (frontend ~/RT-ComOps)

Copie-colle le bloc ci-dessous tel quel dans Claude Code ouvert sur `~/RT-ComOps`.

---

## PROMPT

Tu travailles sur le frontend **RT-ComOps** (`~/RT-ComOps`) qui doit communiquer avec le backend **KSM Kernel Layer** (monolithe Spring Boot sur `http://localhost:8080`, prefix `/api`).

### Contexte obligatoire — lis d’abord

1. `docs/backend-integration/BACKEND_INTEGRATION.md` — flux, entités, headers
2. `docs/backend-integration/backend-contract.json` — contrat machine-readable
3. Backend de référence validé (60 assertions curl OK) :
   `/media/bala/Nouveau nom/KSM_Kernel_Layer/scripts/curl-business-owner-flow.sh`

Lance l’audit avant et après tes changements :

```bash
node scripts/check-backend-integration.mjs
```

Objectif : **0 erreur** dans l’audit, et un parcours UI complet auth → organisation → rôles → employés avec **tous les champs** des entités backend.

### Configuration

- `.env.local` doit utiliser :
  - `NEXT_PUBLIC_API_BASE_URL=http://localhost:8080`
  - `NEXT_PUBLIC_AUTH_CLIENT_ID=dev-platform-backend`
  - `NEXT_PUBLIC_AUTH_CLIENT_KEY=dev-api-key`
- Chaque requête `/api/**` envoie `X-Client-Id` + `X-Api-Key`.
- Routes authentifiées : `Authorization: Bearer <jwt>`.
- **`X-Tenant-Id`** = UUID tenant (sign-up/login) — **ne pas** y mettre l’organizationId.
- **`X-Organization-Id`** = UUID organisation active (employees, HRM, services org).

### Flux à implémenter de bout en bout

1. **Sign-up** `POST /api/auth/sign-up` avec tous les champs `PublicSignUpRequest` (firstName, lastName, username, email, phoneNumber, password, accountType, businessType, onboardingData).
   - Stocker immédiatement `accessToken`, `tenantId`, `actorId` dans le auth store.
   - Ne pas obliger l’utilisateur à se reconnecter après inscription.

2. **Onboarding user** : `PUT /api/users/me/onboarding`, `PUT /api/users/me/identity-onboarding` (tous champs).

3. **Business actor** : `POST /api/actors/onboarding` avec **tous** les champs `BusinessActorRequest` (formulaire onboarding étendu).

4. **Organisation** : `POST /api/organizations` avec **tous** les champs `CreateOrganizationRequest`.
   - Utiliser `organizationType: "PRIVATE_COMPANY"` (alias JSON `service` accepté).
   - Alias : `displayName`/`legalName` ou `shortName`/`longName`.
   - Après création : récupérer l’agence siège via `GET /api/organizations/{id}/agencies` (`isHeadquarter`, code `HQ`).

5. **Souscription HRM** (obligatoire avant employees) :
   `POST /api/organizations/{organizationId}/services`
   body : `{ serviceCode: "HRM", requestQuotaLimit, requestQuotaWindowSeconds }`
   header : `X-Organization-Id`.

6. **Rôles** :
   - Créer via `POST /api/roles` (`CreateRoleRequest` : code, name, scopeType, permissions[]) — **pas** `/api/administration/roles`.
   - Lister pour les employés via `GET /api/employees/roles` (pas administration).

7. **Employés** (3 étapes avant invite) :
   - `POST /api/actors` — tous champs `CreateActorRequest`
   - `POST /api/auth/register` — tous champs `RegisterUserRequest` (owner `tenant:admin`)
   - `POST /api/employees/invite?organizationId=` — `InviteEmployeeRequest` : email, roleId, agencyId (HQ), permissions optionnel
   - Lister : `GET /api/employees?organizationId=`

### Corrections P0 identifiées par l’audit

- `lib/core/OpenAPI.ts` : corriger headers (`X-Tenant-Id` depuis store.tenantId, `X-Organization-Id` depuis store.organizationId).
- `lib/stores/auth.store.ts` : ajouter et persister `tenantId`.
- `lib/auth/resolve-org.ts` : ne pas confondre tenantId et organizationId.
- `lib/services/EmployeesRolesService.ts` : migrer vers `RoleControllerService` + flux pré-register acteur/user.
- `lib/api.ts` : employees avec query `organizationId` + header org ; sign-up champs complets.
- `app/onboarding/page.tsx` : formulaires exhaustifs + souscription HRM post-org.
- `components/landing/login-modal.tsx` : session directe après sign-up si `accessToken` présent.
- `app/(dashboard)/hrm/employees/page.tsx` et `components/personnel/**` : UI rôle + agence + création employé complète.

### Contraintes

- Réutiliser les services générés dans `lib/generated/` quand ils existent.
- Garder `unwrap()` pour les réponses `{ success, data }`.
- Ne pas réintroduire d’URLs multi-services (8081/8082) — tout passe par `:8080/api`.
- Tests : lancer `node scripts/check-backend-integration.mjs` et décrire le parcours manuel testé.

### Livrables attendus

1. Code frontend aligné (P0 + P1 minimum).
2. `docs/backend-integration/gaps-report.json` à jour (audit `--json`).
3. Résumé des fichiers modifiés et du parcours UI testé.

Commence par exécuter l’audit, liste les écarts, puis implémente dans l’ordre du flux ci-dessus.

---
