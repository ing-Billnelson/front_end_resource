# ComOps Backend — Audit Complet du Workflow API

> **Usage :** Ce fichier documente l'intégralité des endpoints, modèles, règles métier et
> contraintes de sécurité du backend. Il sert de référence pour adapter un frontend existant.

---

## Table des matières

1. [Architecture générale](#1-architecture-générale)
2. [Authentification & Sécurité](#2-authentification--sécurité)
3. [Controllers & Endpoints](#3-controllers--endpoints)
4. [Modèles de domaine](#4-modèles-de-domaine)
5. [Règles métier](#5-règles-métier)
6. [Valeurs d'énumérations](#6-valeurs-dénumérations)
7. [Interfaces UseCase (contrats d'entrée)](#7-interfaces-usecase-contrats-dentrée)

---

## 1. Architecture générale

```
Client (Frontend)
    │  Authorization: Bearer <JWT>
    │  X-Tenant-ID: <UUID organisation>   ← obligatoire pour les tiers
    ▼
Spring WebFlux (Reactive)
    │
    ├─ /auth/**                         Public — login/register
    ├─ /api/v1/actors/**                Authentifié — profil Business Actor
    ├─ /organizations/**                Authentifié — organisations
    ├─ /api/v1/agencies/**              Authentifié + RBAC — agences
    ├─ /warehouses/**                   Authentifié — alias entrepôts
    ├─ /api/v1/employees/**             Authentifié + RBAC RH — employés
    ├─ /api/v1/customers/**             Authentifié + X-Tenant-ID
    ├─ /api/v1/prospects/**             Authentifié + X-Tenant-ID
    ├─ /api/v1/suppliers/**             Authentifié + X-Tenant-ID
    ├─ /api/v1/sales-agents/**          Authentifié + X-Tenant-ID
    ├─ /api/v1/portal/**                Token tier (ROLE_TIER_*)
    └─ /users/**                        Authentifié — profil utilisateur
```

**Stack :** Java 21 · Spring Boot 3.2.1 · WebFlux/Reactor · R2DBC · PostgreSQL · JWT HS256

---

## 2. Authentification & Sécurité

### 2.1 Structure du token JWT

```json
{
  "header": { "alg": "HS256", "typ": "JWT" },
  "payload": {
    "sub": "<UUID utilisateur>",
    "iat": 1700000000,
    "exp": 1700086400,
    "roles": ["ROLE_USER"]
  }
}
```

**Envoi :** `Authorization: Bearer <token>`

### 2.2 Contexte de sécurité (SecurityUtils)

| Méthode | Résolution |
|---|---|
| `getCurrentUserId()` | UUID extrait du claim `sub` |
| `getCurrentOrganizationId()` | 1. Header `X-Tenant-ID` → 2. Owner via BusinessActor → 3. Membre via OrganizationMember |

### 2.3 Modèle RBAC

**Propriétaire (Owner)**
- Utilisateur qui a créé l'organisation via son BusinessActor
- Accès total à toutes les ressources de l'organisation

**Membre (OrganizationMember)**
- Invité/créé par le propriétaire avec un `Role`
- Portée globale si `agencyId = null`, sinon limité à son agence

**Méthodes RbacEvaluator**

| Méthode | Description |
|---|---|
| `isOwner()` | Vérifie si l'utilisateur est propriétaire de l'organisation |
| `hasPermission(resource, action)` | Vérifie via Role → RolePermission → Permission |
| `canManageStaffForAgency(agencyId)` | Owner: tout · Global admin: AGENCY:MANAGE_GLOBAL · Local: AGENCY:MANAGE_LOCAL + même agence |

**Ressources et actions de permission**

| Ressource | Actions disponibles |
|---|---|
| CUSTOMER | CREATE, READ, UPDATE, DELETE |
| SUPPLIER | CREATE, READ, UPDATE, DELETE |
| PROSPECT | CREATE, READ, UPDATE, DELETE, CONVERT |
| SALES_AGENT | CREATE, READ, UPDATE, DELETE |
| FINANCE | (réservé opérations comptables) |
| REPORT | VIEW_LOCAL, VIEW_GLOBAL |
| AGENCY | MANAGE_LOCAL, MANAGE_GLOBAL |
| INVENTORY | (réservé stock) |

**Rôles prédéfinis en base**

| Rôle | Description |
|---|---|
| ROLE_ADMIN | Administrateur système |
| ROLE_MANAGER | Responsable agence/organisation |
| ROLE_COMMERCIAL | Agent commercial |
| ROLE_TIER_CUSTOMER | Accès portail client |
| ROLE_TIER_SUPPLIER | Accès portail fournisseur |
| ROLE_TIER_PROSPECT | Accès portail prospect |
| ROLE_TIER_AGENT | Accès portail agent commercial |

---

## 3. Controllers & Endpoints

### 3.1 AuthController — `/auth`

> Endpoints publics, pas de token requis.

---

#### `POST /auth/login`

Authentification d'un utilisateur interne (employé, propriétaire).

**Request body**
```json
{ "email": "user@example.com", "password": "motdepasse" }
```

**Response 200**
```json
{
  "token": "<JWT>",
  "user": { "id": "...", "email": "...", "firstName": "...", "lastName": "...", "roles": ["ROLE_USER"], "plan": "FREE_TIER" }
}
```

---

#### `POST /auth/portal/login`

Authentification d'un tiers (client, fournisseur, prospect, agent) pour le portail self-service.

**Request body** — identique à `/auth/login`

**Response 200**
```json
{
  "token": "<JWT avec ROLE_TIER_*>",
  "user": { ... },
  "tierProfile": { "<objet ThirdParty complet>" }
}
```

---

#### `POST /auth/register`

Inscription publique — crée un compte "orphelin" sans organisation.

**Request body**
```json
{
  "firstName": "Jean",
  "lastName": "Dupont",
  "email": "jean@exemple.cm",
  "company": "Fokam SA",
  "password": "MotDePasse123!"
}
```

**Response 201** → `User`

---

### 3.2 BusinessActorController — `/api/v1/actors`

> `Authorization: Bearer <token>` requis sur tous les endpoints.
> Profil légal/commercial du propriétaire d'organisation.

---

#### `POST /api/v1/actors/onboarding`

Crée le profil Business Actor de l'utilisateur courant.
**Règle :** Un seul par utilisateur → 409 si déjà existant.

**Request body**
```json
{
  "name": "Fokam Trading SARL",
  "niu": "M012345678901F",
  "tradeRegistryNumber": "RC/DLA/2020/B/1234",
  "website": "https://fokam-trading.cm",
  "contactPhone": "+237699001122",
  "privateAddress": "BP 1234, Douala",
  "businessAddress": "Rue du Commerce, Akwa, Douala",
  "businessProfile": "Import/export de matériaux de construction"
}
```

**Response 200** → `BusinessActor`

---

#### `GET /api/v1/actors/me`

Retourne le BusinessActor de l'utilisateur courant. **404** si non créé.

**Response 200** → `BusinessActor`

---

#### `GET /api/v1/actors/{id}`

Récupère un BusinessActor par son UUID. **404** si introuvable.

**Path param :** `id: UUID`

**Response 200** → `BusinessActor`

---

#### `PUT /api/v1/actors/me`

Mise à jour partielle — les champs `null` ne sont pas modifiés.

**Request body** (tous les champs optionnels)
```json
{
  "name": "Nouveau nom",
  "niu": null,
  "tradeRegistryNumber": null,
  "website": "https://nouveau-site.cm",
  "contactPhone": "+237699887766",
  "privateAddress": null,
  "businessAddress": "Nouvelle adresse",
  "businessProfile": "Nouveau profil d'activité"
}
```

**Response 200** → `BusinessActor`

---

### 3.3 OrganizationController — `/organizations`

---

#### `POST /organizations`

Crée une organisation. Pré-requis : l'utilisateur doit avoir un BusinessActor.

**Request body**
```json
{
  "name": "Fokam Trading",
  "serviceType": "COMMERCE",
  "email": "contact@fokam-trading.cm",
  "description": "Commerce général import/export"
}
```

**Response 201** → `Organization`

---

#### `GET /organizations/my`

Liste les organisations dont l'utilisateur est propriétaire.

**Response 200** → `Organization[]`

---

#### `GET /organizations/{id}`

Récupère une organisation par UUID.

**Response 200** → `Organization` | **404**

---

#### `PATCH /organizations/{id}`

Mise à jour d'une organisation. Seul le propriétaire peut modifier.

**Request body** — mêmes champs que la création.

**Response 200** → `Organization`

---

#### `POST /organizations/{id}/transfer/{newOwnerId}`

Transfère la propriété à un autre BusinessActor. Irréversible sans autre action.

**Path params :** `id: UUID, newOwnerId: UUID`

**Response 200** → `Organization`

---

### 3.4 AgencyController — `/api/v1/agencies`

> RBAC écriture : Owner **ou** permission `AGENCY:MANAGE_LOCAL`.
> **Règles plan :** FREE_TIER bloqué · FREELANCE max 1 agence · PROFESSIONAL illimité.

---

#### `GET /api/v1/agencies`

Liste toutes les agences de l'organisation courante. Filtre optionnel par type.

**Query params :** `type?: WAREHOUSE | POS | OFFICE | HQ`

**Response 200** → `Agency[]`

---

#### `GET /api/v1/agencies/active`

Liste uniquement les agences avec `isActive = true`.

**Response 200** → `Agency[]`

---

#### `GET /api/v1/agencies/warehouses`

Alias de `GET /api/v1/agencies?type=WAREHOUSE`.

**Response 200** → `Agency[]`

---

#### `GET /api/v1/agencies/headquarter`

Retourne le siège social (HQ) de l'organisation.

**Response 200** → `Agency` | **404** si aucun HQ

---

#### `GET /api/v1/agencies/by-city`

Filtre les agences par ville.

**Query params :** `city: String (obligatoire)`

**Response 200** → `Agency[]`

---

#### `GET /api/v1/agencies/{id}`

**Path param :** `id: UUID`

**Response 200** → `Agency` | **404**

---

#### `POST /api/v1/agencies`

Crée une agence.

**Request body**
```json
{
  "name": "Entrepôt Bonabéri",
  "type": "WAREHOUSE",
  "isHeadquarter": false,
  "address": "Zone Industrielle, Bonabéri, Douala",
  "city": "Douala",
  "country": "Cameroun",
  "timezone": "Africa/Douala",
  "phone": "+237699001122",
  "email": "entrepot.bona@fokam-trading.cm",
  "description": "Dépôt principal zone Littoral",
  "latitude": 4.0511,
  "longitude": 9.7085
}
```

**Response 201** → `Agency`
**409** si HQ déjà existant et `isHeadquarter=true`

---

#### `PUT /api/v1/agencies/{id}`

Mise à jour partielle — `null` = champ non modifié.

**Request body** (tous optionnels)
```json
{
  "name": "Nouveau nom",
  "shortName": "BONA",
  "type": "WAREHOUSE",
  "address": "...",
  "city": "...",
  "country": "...",
  "timezone": "...",
  "phone": "...",
  "email": "...",
  "description": "...",
  "isHeadquarter": false
}
```

**Response 200** → `Agency`

---

#### `PATCH /api/v1/agencies/{id}/activate`

Passe `isActive` à `true`.

**Response 200** → `Agency`

---

#### `PATCH /api/v1/agencies/{id}/deactivate`

Passe `isActive` à `false`.

**Response 200** → `Agency`

---

#### `DELETE /api/v1/agencies/{id}`

Supprime une agence. **Règle :** impossible si c'est le HQ.

**Response 204** No Content

---

### 3.5 WarehouseController — `/warehouses`

Alias simplifié pour les entrepôts (type forcé à WAREHOUSE).

#### `GET /warehouses` → identique à `GET /api/v1/agencies?type=WAREHOUSE`
#### `POST /warehouses` → identique à `POST /api/v1/agencies` avec `type="WAREHOUSE"` et `isHeadquarter=false` forcés

---

### 3.6 EmployeeController — `/api/v1/employees`

> RBAC : Owner/Admin global ou droits RH (`canManageStaffForAgency`) sur l'agence cible.

---

#### Endpoints membres

| Méthode | Path | Description | RBAC |
|---|---|---|---|
| GET | `/` | Tous les membres (owner=tout; manager=son agence) | Authentifié |
| GET | `/active` | Membres actifs seulement | Authentifié |
| GET | `/by-agency/{agencyId}` | Membres d'une agence | `canManageStaff` |
| GET | `/{id}` | Membre par UUID | Scope vérifié |
| POST | `/invite` | Inviter par email (mot de passe généré) | `canManageStaff` |
| POST | `/` | Créer avec mot de passe explicite | `canManageStaff` |
| PUT | `/{id}` | Mise à jour partielle | `canManageStaff` |
| PATCH | `/{id}/activate` | Activer | `canManageStaff` |
| PATCH | `/{id}/deactivate` | Désactiver (compte conservé) | `canManageStaff` |
| DELETE | `/{id}` | Supprimer membre ET compte user | `canManageStaff` |
| POST | `/{id}/resend-invitation` | Regen mot de passe + renvoi email | `canManageStaff` |

---

#### `POST /api/v1/employees/invite`

Génère un mot de passe aléatoire (12 chars) et envoie un email d'invitation.

**Request body**
```json
{
  "firstName": "Rodrigue",
  "lastName": "Nkengmo",
  "email": "rodrigue@fokam.cm",
  "roleId": "<UUID>",
  "agencyId": "<UUID ou null>",
  "jobTitle": "Responsable Logistique",
  "department": "Supply Chain",
  "phoneNumber": "+237677112233",
  "employmentType": "FULL_TIME"
}
```

**Response 201** → `OrganizationMember`

---

#### `POST /api/v1/employees`

Création directe avec mot de passe fourni par le créateur.

**Request body**
```json
{
  "firstName": "Marie",
  "lastName": "Fotso",
  "email": "marie@fokam.cm",
  "password": "MotDePasseExplicite1!",
  "roleId": "<UUID>",
  "agencyId": "<UUID ou null>",
  "permissionIds": ["<UUID>", "<UUID>"],
  "jobTitle": "Comptable",
  "department": "Finance",
  "phoneNumber": "+237699001234",
  "employmentType": "PART_TIME"
}
```

> `roleId` OU `permissionIds` requis (pas les deux). Si `permissionIds` fourni, un rôle custom est créé automatiquement.

**Response 201** → `OrganizationMember`

---

#### `PUT /api/v1/employees/{id}`

**Request body** (tous optionnels)
```json
{
  "roleId": "<UUID>",
  "agencyId": "<UUID>",
  "jobTitle": "Nouveau titre",
  "department": "Nouveau département",
  "phoneNumber": "+237699000000",
  "employmentType": "CONTRACTOR"
}
```

**Response 200** → `OrganizationMember`

---

#### Endpoints rôles

| Méthode | Path | Description | RBAC |
|---|---|---|---|
| GET | `/roles` | Tous les rôles système + custom | Authentifié |
| GET | `/roles/{roleId}` | Rôle par UUID | Authentifié |
| POST | `/roles` | Créer un rôle global | Owner uniquement |
| DELETE | `/roles/{roleId}` | Supprimer un rôle | Owner uniquement |

**`POST /api/v1/employees/roles` — Request body**
```json
{ "name": "Directeur Régional", "description": "Supervise plusieurs agences" }
```

---

#### Endpoints permissions

| Méthode | Path | Description | RBAC |
|---|---|---|---|
| GET | `/permissions` | Catalogue complet des permissions | Authentifié |
| GET | `/roles/{roleId}/permissions` | Permissions d'un rôle | Authentifié |
| PUT | `/roles/{roleId}/permissions` | **Remplacement complet** des permissions | Owner uniquement |
| POST | `/roles/{roleId}/permissions` | **Ajout** de permissions (sans retrait) | Owner uniquement |

**Request body pour PUT et POST**
```json
{ "permissionIds": ["<UUID>", "<UUID>"] }
```

**PUT Response 200** → `Role` (avec permissions mises à jour)
**POST Response 204** No Content

---

### 3.7 CustomerController — `/api/v1/customers`

> Header `X-Tenant-ID: <UUID organisation>` obligatoire pour les opérations de liste/création.

---

| Méthode | Path | Description | Status |
|---|---|---|---|
| POST | `/` | Créer un client | 201 |
| PUT | `/{id}` | Mettre à jour | 200 |
| GET | `/{id}` | Récupérer par UUID | 200 |
| GET | `/` | Lister (X-Tenant-ID) | 200 |
| DELETE | `/{id}` | Supprimer | 204 |
| GET | `/by-bank-account/{bankAccountNumber}` | Recherche par RIB | 200 |
| GET | `/by-accounting-account/{accountingAccount}` | Recherche par compte comptable | 200 |
| PATCH | `/{id}/bank-account` | Affecter compte bancaire | 200 |
| PATCH | `/{id}/accounting-account` | Affecter compte comptable | 200 |
| PATCH | `/{id}/activate` | Activer | 200 |
| PATCH | `/{id}/deactivate` | Désactiver | 200 |
| GET | `/{id}/bank-accounts` | Lister les comptes bancaires | 200 |
| POST | `/{id}/bank-accounts` | Ajouter un compte bancaire | 201 |
| DELETE | `/{id}/bank-accounts/{bankAccountId}` | Supprimer un compte | 204 |
| PATCH | `/{id}/bank-accounts/{bankAccountId}/set-primary` | Définir comme principal | 204 |
| GET | `/statistics` | Statistiques (total/actif/inactif) | 200 |
| GET | `/without-accounting-account` | Sans compte comptable | 200 |
| GET | `/without-bank-account` | Sans compte bancaire | 200 |
| POST | `/{id}/resend-credentials` | Regen mot de passe + envoi email | 204 |

**Request body création/mise à jour (Customer)**
```json
{
  "tenantId": "<UUID>",
  "code": "CLI-001",
  "name": "Brasseries du Cameroun SA",
  "shortName": "BC",
  "description": "...",
  "accountingAccount": "411000",
  "bankAccountNumber": "CM21...",
  "taxNumber": "M012345678901F",
  "tradeRegistryNumber": "RC/DLA/2020/B/1234",
  "vatNumber": "FR76...",
  "type": "COMPANY",
  "businessSector": "INDUSTRY",
  "companySize": "LARGE",
  "email": "contact@bc.cm",
  "phoneNumber": "+237222222222",
  "website": "https://bc.cm",
  "preferredChannel": "EMAIL",
  "logoUrl": "https://...",
  "notes": "Client prioritaire",
  "address": "Boulangerie, Douala",
  "addressComplement": "Bâtiment C",
  "postalCode": "00237",
  "city": "Douala",
  "country": "Cameroun",
  "active": true,
  "segment": "COMPANY",
  "creditLimit": 5000000.00,
  "acquisitionChannel": "NETWORK",
  "customerVatNumber": "CM00001",
  "vatSubject": true,
  "retailSale": false,
  "semiWholesale": false,
  "wholesale": true,
  "superWholesale": false,
  "ohadaType": "ORDINARY"
}
```

**Request body BankAccount**
```json
{
  "label": "Compte principal SCB",
  "bankName": "Société Commerciale de Banque",
  "iban": "CM2100010001000100010001001",
  "swiftBic": "SCBMCMCX",
  "currency": "XAF",
  "isPrimary": true
}
```

---

### 3.8 ProspectController — `/api/v1/prospects`

Structure identique à CustomerController avec les endpoints supplémentaires :

| Méthode | Path | Description | Status |
|---|---|---|---|
| POST | `/{id}/convert` | Convertit en client | 201 |
| GET | `/statistics/conversions` | Nombre de conversions | 200 |

**Champs spécifiques Prospect (en plus des champs ThirdParty)**
```json
{
  "source": "RECOMMENDATION",
  "potential": "HIGH",
  "probability": 75,
  "conversionDate": "2025-06-01",
  "notes": "Rencontré au salon PROMOTE 2024"
}
```

---

### 3.9 SalesAgentController — `/api/v1/sales-agents`

Structure identique à CustomerController (avec bank-accounts).

**Champs spécifiques SalesAgent**
```json
{
  "agentType": "EXTERNAL",
  "coveredZones": "Grand Sud Cameroun",
  "specializations": "BTP, Matériaux de construction",
  "commission": 5.5,
  "contractStartDate": "2024-01-01",
  "contractEndDate": "2025-12-31"
}
```

---

### 3.10 SupplierController — `/api/v1/suppliers`

Structure identique à SalesAgentController.

**Champs spécifiques Supplier**
```json
{
  "paymentMode": "TRANSFER",
  "mainProductType": "HARDWARE",
  "deliveryLeadTime": "7-14 jours",
  "certification": "ISO 9001:2015"
}
```

---

### 3.11 TierPortalController — `/api/v1/portal`

> Token tier requis (`ROLE_TIER_CUSTOMER`, `ROLE_TIER_SUPPLIER`, etc.)
> Endpoints pour les tiers authentifiés sur le portail self-service.

| Méthode | Path | Description | Status |
|---|---|---|---|
| GET | `/dashboard` | Tableau de bord enrichi + statistiques | 200 |
| GET | `/me` | Profil du tiers courant | 200 |
| PATCH | `/me` | Mise à jour partielle (infos contact uniquement) | 200 |
| POST | `/change-password` | Changer son mot de passe | 204 |
| GET | `/bank-accounts` | Ses comptes bancaires | 200 |

**Request body change-password**
```json
{ "currentPassword": "ancienMDP", "newPassword": "nouveauMDP123!" }
```

**Response GET /dashboard → TierPortalStatistics**
```json
{
  "tierId": "<UUID>",
  "tierName": "Brasseries du Cameroun",
  "role": "ROLE_TIER_CUSTOMER",
  "active": true,
  "hasEmail": true,
  "hasPhoneNumber": true,
  "hasAddress": true,
  "hasBankAccount": true,
  "hasAccountingAccount": false,
  "hasLogoUrl": false,
  "profileCompletenessPercent": 78,
  "bankAccountCount": 2,
  "memberSince": "2024-01-15T10:30:00Z",
  "lastUpdated": "2025-04-10T14:22:00Z",
  "customerStats": {
    "segment": "COMPANY",
    "ohadaType": "ORDINARY",
    "vatSubject": true,
    "retailSale": false,
    "wholesale": true,
    "superWholesale": false,
    "semiWholesale": false
  }
}
```

---

### 3.12 UserController — `/users`

| Méthode | Path | Description |
|---|---|---|
| GET | `/me` | Profil utilisateur courant |
| PUT | `/me/plan` | Changer de plan d'abonnement |
| PUT | `/me/onboarding` | Mettre à jour le statut d'onboarding |

**Request body PUT /me/plan**
```json
{ "plan": "PROFESSIONAL" }
```

**Request body PUT /me/onboarding**
```json
{ "step": 2, "status": "IN_PROGRESS" }
```

---

## 4. Modèles de domaine

### 4.1 User

```typescript
{
  id: string (UUID)
  organizationId: string (UUID)
  email: string
  password: string        // write-only, jamais retourné
  firstName: string
  lastName: string
  phoneNumber: string
  profilePictureUrl: string
  jobTitle: string
  businessActorId: string (UUID)
  isActive: boolean
  roles: string[]
  plan: "FREE_TIER" | "FREELANCE" | "PROFESSIONAL"
  onboardingStatus: "NOT_STARTED" | "IN_PROGRESS" | "COMPLETED"
  onboardingStep: number
  createdAt: string (ISO 8601)
  updatedAt: string (ISO 8601)
}
```

### 4.2 BusinessActor

```typescript
{
  id: string (UUID)
  name: string              // Raison sociale
  businessId: string        // Identifiant métier lisible
  niu: string               // NIU Cameroun (14 chars, ex: M012345678901F)
  tradeRegistryNumber: string  // RCCM (ex: RC/DLA/2020/B/1234)
  website: string
  contactPhone: string
  privateAddress: string
  businessAddress: string
  businessProfile: string
  createdAt: string (ISO 8601)
  updatedAt: string (ISO 8601)
}
```

### 4.3 Organization

```typescript
{
  id: string (UUID)
  businessActorId: string (UUID)
  code: string
  name: string
  serviceType: string
  isIndividualBusiness: boolean
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED"
  managerId: string (UUID)
  email: string
  description: string
  logoUri: string
  logoId: string (UUID)
  websiteUrl: string
  socialNetwork: string   // JSON stringifié
  businessRegistrationNumber: string
  taxNumber: string
  capitalShare: number
  ceoName: string
  yearFounded: number
  foundingDate: string (YYYY-MM-DD)
  legalForm: string
  keywords: string
  numberOfEmployees: number
  isActive: boolean
  createdAt: string (ISO 8601)
  updatedAt: string (ISO 8601)
}
```

### 4.4 Agency

```typescript
{
  id: string (UUID)
  organizationId: string (UUID)
  code: string
  name: string
  shortName: string
  longName: string
  type: "HQ" | "WAREHOUSE" | "POS" | "OFFICE"
  location: string
  address: string
  city: string
  country: string
  latitude: number
  longitude: number
  timezone: string          // ex: "Africa/Douala"
  ownerId: string (UUID)
  managerId: string (UUID)
  transferable: boolean
  isHeadquarter: boolean
  isActive: boolean
  isPublic: boolean
  isBusiness: boolean
  isIndividualBusiness: boolean
  logoUri: string
  logoId: string (UUID)
  phone: string
  email: string
  whatsapp: string
  socialNetwork: string     // JSON stringifié
  greetingMessage: string
  description: string
  openTime: string          // ex: "08:00"
  closeTime: string         // ex: "18:00"
  averageRevenue: number
  capitalShare: number
  registrationNumber: string
  taxNumber: string
  keywords: string[]
  totalAffiliatedCustomers: number
  nearbyPoints: PointOfInterest[]
  createdAt: string (ISO 8601)
  updatedAt: string (ISO 8601)
}
```

### 4.5 OrganizationMember

```typescript
{
  id: string (UUID)
  organizationId: string (UUID)
  userId: string (UUID)
  userEmail: string
  userFirstName: string
  userLastName: string
  phoneNumber: string
  agencyId: string | null (UUID)   // null = portée globale
  agencyName: string
  jobTitle: string
  department: string
  employmentType: "FULL_TIME" | "PART_TIME" | "CONTRACTOR" | "INTERN"
  roleId: string (UUID)
  roleName: string
  roleDescription: string
  permissions: string[]
  isActive: boolean
  joinedAt: string (ISO 8601)
  updatedAt: string (ISO 8601)
}
```

### 4.6 Role

```typescript
{
  id: string (UUID)
  name: string
  description: string
  permissions: Permission[]   // vide par défaut
}
```

### 4.7 Permission

```typescript
{
  id: string (UUID)
  resource: string    // ex: "CUSTOMER", "AGENCY"
  action: string      // ex: "CREATE", "MANAGE_LOCAL"
  description: string
}
```

### 4.8 ThirdParty (base commune)

```typescript
{
  id: string (UUID)
  tenantId: string (UUID)
  agencyId: string (UUID)
  code: string
  name: string
  shortName: string
  description: string
  accountingAccount: string
  bankAccountNumber: string
  taxNumber: string
  tradeRegistryNumber: string
  vatNumber: string
  type: "INDIVIDUAL" | "COMPANY" | "RESELLER"
  businessSector: "IT" | "FINANCE" | "HEALTH" | "INDUSTRY" | "COMMERCE"
  companySize: "MICRO" | "SME" | "ETI" | "LARGE"
  email: string
  phoneNumber: string
  website: string
  preferredChannel: "EMAIL" | "PHONE" | "MAIL" | "IN_PERSON"
  logoUrl: string
  notes: string
  address: string
  addressComplement: string
  postalCode: string
  city: string
  country: string
  active: boolean
  createdAt: string (ISO 8601)
  updatedAt: string (ISO 8601)
}
```

### 4.9 Customer (extends ThirdParty)

```typescript
{
  ...ThirdParty,
  segment: "INDIVIDUAL" | "COMPANY" | "RESELLER"
  creditLimit: number
  acquisitionChannel: "WEB" | "NETWORK" | "RECOMMENDATION" | "PROSPECT_CONVERSION"
  customerVatNumber: string
  vatSubject: boolean
  retailSale: boolean
  semiWholesale: boolean
  wholesale: boolean
  superWholesale: boolean
  ohadaType: "ORDINARY" | "STATE" | "GROUP" | "DOUBTFUL" | "MISC"
}
```

### 4.10 Supplier (extends ThirdParty)

```typescript
{
  ...ThirdParty,
  paymentMode: "TRANSFER" | "CHECK" | "DRAFT"
  mainProductType: "ELECTRONICS" | "HARDWARE" | "SOFTWARE"
  deliveryLeadTime: string
  certification: string
}
```

### 4.11 Prospect (extends ThirdParty)

```typescript
{
  ...ThirdParty,
  source: "WEBSITE" | "SOCIAL_NETWORK" | "EVENT" | "RECOMMENDATION"
  potential: "LOW" | "MEDIUM" | "HIGH" | "STRATEGIC"
  probability: number   // 0-100
  conversionDate: string (YYYY-MM-DD)
  notes: string
}
```

### 4.12 SalesAgent (extends ThirdParty)

```typescript
{
  ...ThirdParty,
  agentType: "INTERNAL" | "EXTERNAL" | "INDEPENDENT"
  coveredZones: string
  specializations: string
  commission: number    // pourcentage
  contractStartDate: string (YYYY-MM-DD)
  contractEndDate: string (YYYY-MM-DD)
}
```

### 4.13 BankAccount

```typescript
{
  id: string (UUID)
  thirdPartyId: string (UUID)
  label: string
  iban: string
  swiftBic: string
  bankName: string
  currency: string    // ex: "XAF"
  isPrimary: boolean
  createdAt: string (ISO 8601)
  updatedAt: string (ISO 8601)
}
```

### 4.14 TierPortalStatistics

```typescript
{
  tierId: string (UUID)
  tierName: string
  role: string
  active: boolean
  hasEmail: boolean
  hasPhoneNumber: boolean
  hasAddress: boolean
  hasBankAccount: boolean
  hasAccountingAccount: boolean
  hasLogoUrl: boolean
  profileCompletenessPercent: number   // 0-100
  bankAccountCount: number
  memberSince: string (ISO 8601)
  lastUpdated: string (ISO 8601)
  // Un seul de ces objets selon le rôle du tier
  customerStats?: {
    segment: string, ohadaType: string, vatSubject: boolean,
    retailSale: boolean, wholesale: boolean, superWholesale: boolean, semiWholesale: boolean
  }
  supplierStats?: {
    paymentMode: string, mainProductType: string, deliveryLeadTime: string, certification: string
  }
  prospectStats?: {
    conversionProbability: number, potential: string, source: string, converted: boolean
  }
  agentStats?: {
    agentType: string, coveredZones: string, specializations: string,
    commissionRate: number, contractStartDate: string, contractEndDate: string
  }
}
```

---

## 5. Règles métier

### 5.1 Onboarding (flux obligatoire pour propriétaire)

```
POST /auth/register
    → Compte utilisateur créé (plan FREE_TIER, onboardingStatus NOT_STARTED)

POST /api/v1/actors/onboarding
    → BusinessActor créé (un seul par user, 409 si déjà existant)

POST /organizations
    → Organisation créée (nécessite BusinessActor)
    → Utilisateur devient Owner

POST /api/v1/agencies           (optionnel, plan >= FREELANCE)
    → Agences créées

POST /api/v1/employees/invite   (optionnel)
    → Employés invités
```

### 5.2 Limites par plan

| Plan | Agences max | Employés | Fonctionnalités |
|---|---|---|---|
| FREE_TIER | 0 | 0 | Personnel uniquement |
| FREELANCE | 1 | Limité | Usage solo/petit |
| PROFESSIONAL | Illimité | Illimité | Toutes |

### 5.3 Unicité et contraintes

| Contrainte | Règle |
|---|---|
| HQ par organisation | 1 seul — 409 si tentative de création d'un 2e |
| BusinessActor par user | 1 seul — 409 si déjà existant |
| Email employé par organisation | Unique — 409 si doublon |
| Compte bancaire primaire | 1 seul par tiers |
| Conversion prospect | Irréversible (Prospect → Customer) |

### 5.4 Visibilité des employés (RBAC)

| Profil | Visibilité |
|---|---|
| Owner | Tous les membres de l'organisation |
| Admin global (agencyId=null) | Tous les membres de l'organisation |
| Manager local (agencyId≠null) | Uniquement les membres de son agence |

### 5.5 Suppression vs désactivation (Employés)

| Action | Effet |
|---|---|
| `PATCH /{id}/deactivate` | `isActive=false`, compte user conservé |
| `DELETE /{id}` | Supprime le membre ET le compte utilisateur |
| `POST /{id}/resend-invitation` | Génère nouveau mot de passe + email |

### 5.6 Formats attendus (Contexte Cameroun)

| Champ | Format | Exemple |
|---|---|---|
| NIU | 14 caractères | `M012345678901F` |
| RCCM | `RC/[VILLE]/[ANNÉE]/[CAT]/[NUM]` | `RC/DLA/2020/B/1234` |
| Téléphone | E.164 | `+237699001122` |
| Devise | ISO 4217 | `XAF` |
| Timezone | IANA | `Africa/Douala` |
| Latitude/Longitude | Décimal WGS84 | `4.0511 / 9.7085` |
| IBAN | ISO 13616 | `CM21 0001 0001 ...` |
| SWIFT/BIC | 8-11 chars | `SCBMCMCX` |

---

## 6. Valeurs d'énumérations

### User

```
UserPlan:       FREE_TIER | FREELANCE | PROFESSIONAL
OnboardingStatus: NOT_STARTED | IN_PROGRESS | COMPLETED
```

### OrganizationMember

```
EmploymentType: FULL_TIME | PART_TIME | CONTRACTOR | INTERN
```

### Agency

```
type (String):  HQ | WAREHOUSE | POS | OFFICE
```

### ThirdParty commun

```
ThirdPartyType:   INDIVIDUAL | COMPANY | RESELLER
BusinessSector:   IT | FINANCE | HEALTH | INDUSTRY | COMMERCE
CompanySize:      MICRO | SME | ETI | LARGE
PreferredChannel: EMAIL | PHONE | MAIL | IN_PERSON
```

### Customer

```
CustomerSegment:    INDIVIDUAL | COMPANY | RESELLER
AcquisitionChannel: WEB | NETWORK | RECOMMENDATION | PROSPECT_CONVERSION
OhadaCustomerType:  ORDINARY | STATE | GROUP | DOUBTFUL | MISC
```

### Prospect

```
ProspectSource:    WEBSITE | SOCIAL_NETWORK | EVENT | RECOMMENDATION
ProspectPotential: LOW | MEDIUM | HIGH | STRATEGIC
```

### SalesAgent

```
SalesAgentType: INTERNAL | EXTERNAL | INDEPENDENT
```

### Supplier

```
PaymentMode:     TRANSFER | CHECK | DRAFT
MainProductType: ELECTRONICS | HARDWARE | SOFTWARE
```

---

## 7. Interfaces UseCase (contrats d'entrée)

### AuthUseCase

```java
Mono<AuthResponse>       login(AuthRequest)
Mono<PortalAuthResponse> portalLogin(AuthRequest)
Mono<User>               register(RegisterRequest)

record AuthRequest(String email, String password)
record AuthResponse(String token, User user)
record PortalAuthResponse(String token, User user, ThirdParty tierProfile)
record RegisterRequest(String firstName, String lastName, String email, String company, String password)
```

### BusinessActorUseCase

```java
Mono<BusinessActor> createActorFromUser(UUID userId, BusinessActor actorDetails)
Mono<BusinessActor> getCurrentActor(UUID userId)
Mono<BusinessActor> findById(UUID actorId)
Mono<BusinessActor> updateActor(UUID actorId, UpdateActorCommand command)

record UpdateActorCommand(
  String name, String niu, String tradeRegistryNumber, String website,
  String contactPhone, String privateAddress, String businessAddress, String businessProfile
)
```

### AgencyUseCase

```java
Flux<Agency>  getAllAgencies(UUID organizationId)
Flux<Agency>  getActiveAgencies(UUID organizationId)
Flux<Agency>  getAgenciesByType(UUID organizationId, String type)
Flux<Agency>  getAllWarehouses(UUID organizationId)
Flux<Agency>  getAgenciesByCity(UUID organizationId, String city)
Mono<Agency>  getHeadquarter(UUID organizationId)
Mono<Agency>  findAgencyById(UUID id)
Mono<Agency>  createAgency(CreateAgencyCommand command)
Mono<Agency>  updateAgency(UUID id, UpdateAgencyCommand command)
Mono<Agency>  activateAgency(UUID id)
Mono<Agency>  deactivateAgency(UUID id)
Mono<Void>    deleteAgency(UUID id)

record CreateAgencyCommand(
  UUID organizationId, String name, String type, boolean isHeadquarter,
  String address, String city, String country, String timezone,
  String phone, String email, String description,
  BigDecimal latitude, BigDecimal longitude
)
record UpdateAgencyCommand(
  String name, String type, String address, String city, String country,
  String timezone, String phone, String email, String description,
  String shortName, Boolean isHeadquarter
)
```

### EmployeeUseCase

```java
Mono<OrganizationMember>  inviteEmployee(InviteEmployeeCommand)
Mono<OrganizationMember>  createEmployee(CreateEmployeeCommand)
Mono<OrganizationMember>  updateEmployee(UpdateEmployeeCommand)
Mono<OrganizationMember>  activateEmployee(UUID memberId)
Mono<OrganizationMember>  deactivateEmployee(UUID memberId)
Mono<Void>                removeEmployee(UUID memberId)
Mono<Void>                resendInvitation(UUID memberId)
Flux<OrganizationMember>  getEmployees(UUID organizationId)
Flux<OrganizationMember>  getActiveEmployees(UUID organizationId)
Flux<OrganizationMember>  getEmployeesByAgency(UUID organizationId, UUID agencyId)
Mono<OrganizationMember>  findMemberById(UUID memberId)
Flux<Role>                getAllRoles()
Mono<Role>                findRoleById(UUID roleId)
Mono<Role>                createRole(String name, String description)
Mono<Void>                deleteRole(UUID roleId)
Flux<Permission>          getAllPermissions()
Flux<Permission>          getPermissionsByRole(UUID roleId)
Mono<Role>                updateRolePermissions(UUID roleId, List<UUID> permissionIds)
Mono<Void>                assignPermissionsToRole(UUID roleId, List<UUID> permissionIds)

record InviteEmployeeCommand(
  UUID organizationId, String firstName, String lastName, String email,
  UUID roleId, UUID agencyId, String jobTitle, String department,
  String phoneNumber, EmploymentType employmentType
)
record CreateEmployeeCommand(
  UUID organizationId, String firstName, String lastName, String email, String password,
  UUID roleId, UUID agencyId, List<UUID> permissionIds,
  String jobTitle, String department, String phoneNumber, EmploymentType employmentType
)
record UpdateEmployeeCommand(
  UUID memberId, UUID roleId, UUID agencyId,
  String jobTitle, String department, String phoneNumber, EmploymentType employmentType
)
```

---

*Généré le 2026-04-23 — Branch: `gestion-tiers-backend`*
