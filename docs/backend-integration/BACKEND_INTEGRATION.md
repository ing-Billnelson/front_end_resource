# Intégration frontend ↔ KSM Kernel Layer

Ce dossier est la **source de vérité** pour l’agent qui travaille dans `~/RT-ComOps` afin d’aligner le frontend sur le backend actuel (`KSM_Kernel_Layer`).

## Outil d’audit (lancer en premier)

```bash
cd ~/RT-ComOps
node scripts/check-backend-integration.mjs
# ou
npm run check:backend
```

Sortie JSON (CI / agent) :

```bash
node scripts/check-backend-integration.mjs --json > docs/backend-integration/gaps-report.json
```

## Référence backend validée

Le flux complet **auth → onboarding → organisation → HRM → rôles → employés** est prouvé côté backend par :

```
/media/bala/Nouveau nom/KSM_Kernel_Layer/scripts/curl-business-owner-flow.sh
```

Exécution (backend PostgreSQL seul sur `:5433`, sans Redis/Kafka/ES) :

```bash
CLIENT_ID=dev-platform-backend API_KEY=dev-api-key \
  /media/bala/Nouveau\ nom/KSM_Kernel_Layer/scripts/curl-business-owner-flow.sh
```

## Configuration locale frontend

Copier `.env.local.example` → `.env.local` :

| Variable | Valeur locale |
|----------|----------------|
| `NEXT_PUBLIC_API_BASE_URL` | `http://localhost:8080` |
| `NEXT_PUBLIC_AUTH_CLIENT_ID` | `dev-platform-backend` |
| `NEXT_PUBLIC_AUTH_CLIENT_KEY` | `dev-api-key` |

## En-têtes HTTP obligatoires

| En-tête | Quand |
|---------|--------|
| `X-Client-Id` + `X-Api-Key` | **Toutes** les requêtes `/api/**` |
| `Authorization: Bearer <jwt>` | Routes authentifiées |
| `X-Tenant-Id` | UUID du **tenant** (retourné au sign-up / login) |
| `X-Organization-Id` | UUID de l’**organisation active** (routes HRM, employees, services org) |

Ne pas confondre `tenantId` et `organizationId`.

## Flux métier (ordre strict)

```mermaid
sequenceDiagram
  participant FE as Frontend
  participant API as KSM Backend

  FE->>API: POST /api/auth/sign-up
  API-->>FE: accessToken, tenantId, actorId

  FE->>API: PUT /api/users/me/onboarding
  FE->>API: PUT /api/users/me/identity-onboarding
  FE->>API: POST /api/actors/onboarding
  FE->>API: POST /api/organizations
  API-->>FE: organizationId (+ HQ agency auto)

  FE->>API: POST /organizations/{id}/services { HRM }
  FE->>API: POST /api/roles
  FE->>API: POST /api/actors (employé)
  FE->>API: POST /api/auth/register (employé)
  FE->>API: POST /api/employees/invite?organizationId=
```

## Entités — champs à exposer dans les formulaires

### PublicSignUpRequest → `POST /api/auth/sign-up`

| Champ | Obligatoire |
|-------|-------------|
| firstName, lastName, email, password | oui |
| accountType, businessType | oui (`BUSINESS`, `RETAIL`, …) |
| username, phoneNumber | recommandé |
| onboardingData | objet libre (wizardVersion, preferredLanguage, sector, city, country, …) |

Après sign-up : **persister** `accessToken`, `tenantId`, `actorId` dans le store (ne pas forcer un second login).

### BusinessActorRequest → `POST /api/actors/onboarding`

Champs minimum UI actuelle : `name`.  
Champs complets backend : `code`, `isIndividual`, `isAvailable`, `isVerified`, `isActive`, `type`, `role`, `qualifications[]`, `paymentMethods[]`, `addresses[]`, `biography`, `businessId`, `niu`, `tradeRegistryNumber`, `website`, `contactPhone`, `privateAddress`, `businessAddress`, `businessProfile`.

### CreateOrganizationRequest → `POST /api/organizations`

| JSON frontend | Alias backend accepté |
|---------------|----------------------|
| `organizationType` | `service` |
| `displayName` | `shortName` |
| `legalName` | `longName` |

Champs complets : `businessActorId`, `code`, `organizationType`, `isIndividualBusiness`, `email`, `description`, `logoUri`, `logoId`, `websiteUrl`, `socialNetwork`, `businessRegistrationNumber`, `taxNumber`, `capitalShare`, `ceoName`, `yearFounded`, `keywords[]`, `numberOfEmployees`, `legalForm`, `isActive`, `status`.

Utiliser `organizationType: "PRIVATE_COMPANY"` (pas `GENERAL`).

### SubscribeOrganizationServiceRequest → `POST /organizations/{id}/services`

```json
{ "serviceCode": "HRM", "requestQuotaLimit": 10000, "requestQuotaWindowSeconds": 60 }
```

Header : `X-Organization-Id`.

### CreateRoleRequest → `POST /api/roles` (pas `/api/administration/roles`)

```json
{
  "code": "ORG-MGR-XXX",
  "name": "Manager organisation",
  "scopeType": "ORGANIZATION",
  "permissions": ["organizations:write", "sales:write", "inventory:write"]
}
```

Liste pour les selects employé : `GET /api/employees/roles` (avec `X-Organization-Id`).

### Employé — 3 appels avant invite

1. **CreateActorRequest** → `POST /api/actors` (tous les champs identité)
2. **RegisterUserRequest** → `POST /api/auth/register` (owner avec `tenant:admin`)
3. **InviteEmployeeRequest** → `POST /api/employees/invite?organizationId=`  
   Body : `{ email, roleId, agencyId, permissions }`  
   `agencyId` = siège HQ (`GET /organizations/{id}/agencies`, `isHeadquarter: true`).

## Fichiers frontend à modifier en priorité

| Priorité | Fichier | Action |
|----------|---------|--------|
| P0 | `lib/stores/auth.store.ts` | Ajouter `tenantId`, le persister au sign-up/login |
| P0 | `lib/core/OpenAPI.ts` | `X-Tenant-Id` + `X-Organization-Id` séparés |
| P0 | `lib/auth/resolve-org.ts` | Ne jamais mapper `tenantId` → org |
| P0 | `.env.local` | `dev-platform-backend` / `dev-api-key` |
| P1 | `lib/api.ts` | Sign-up complet + headers org sur employees |
| P1 | `lib/services/EmployeesRolesService.ts` | `/api/roles`, `/api/employees/roles`, pré-register avant invite |
| P1 | `app/onboarding/page.tsx` | Tous champs entités + souscription HRM |
| P2 | `components/landing/login-modal.tsx` | Auto-login après sign-up via `accessToken` |
| P2 | `components/personnel/**` | Formulaires rôles/employés champs complets |

## Services OpenAPI générés à utiliser

- `RoleControllerService` → `/api/roles`
- `EmployeeControllerService` → `/api/employees`, `/api/employees/invite`, `/api/employees/roles`
- `OrganizationControllerService` → organisations + agences
- `ActorControllerService` → onboarding + CRUD acteurs

Éviter `AdministrationControllerService` pour le flux owner/employé standard.

## Validation finale

1. `node scripts/check-backend-integration.mjs` → 0 erreur
2. Parcours manuel UI : inscription → onboarding → org → créer rôle → inviter employé
3. Contrôle réseau : chaque POST employees envoie `X-Organization-Id` et query `organizationId`
