# Rapport d'intégration Frontend — RT-ComOps Backend
> **Date :** 2026-04-26  
> **Branche :** `gestion-tiers-backend`  
> **Base URL :** `http://<host>:<port>`  
> **Swagger UI :** `/swagger-ui.html`

---

## Table des matières

1. [Authentification & Headers obligatoires](#1-authentification--headers-obligatoires)
2. [Changements breaking (à intégrer en priorité)](#2-changements-breaking-à-intégrer-en-priorité)
3. [Nouveaux endpoints — Tiers Internes](#3-nouveaux-endpoints--tiers-internes)
4. [Nouveaux endpoints — Documents justificatifs](#4-nouveaux-endpoints--documents-justificatifs)
5. [Nouveaux endpoints — Pré-remplissage employé](#5-nouveaux-endpoints--pré-remplissage-employé)
6. [Nouveaux endpoints — Import bulk CSV/Excel](#6-nouveaux-endpoints--import-bulk-csvexcel)
7. [Catalogue complet des endpoints par module](#7-catalogue-complet-des-endpoints-par-module)
8. [Modèles de données importants](#8-modèles-de-données-importants)
9. [Valeurs d'énumérations](#9-valeurs-dénumérations)
10. [Flux d'intégration — cas d'usage clés](#10-flux-dintégration--cas-dusage-clés)

---

## 1. Authentification & Headers obligatoires

Toutes les routes sauf `/auth/**` nécessitent :

| Header | Type | Obligatoire | Description |
|--------|------|-------------|-------------|
| `Authorization` | `Bearer <JWT>` | ✅ Toutes les routes | Token JWT obtenu via `/auth/login` |
| `X-Tenant-ID` | `UUID` | ✅ Routes multi-tenant | ID de l'organisation courante |

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
X-Tenant-ID: 3fa85f64-5717-4562-b3fc-2c963f66afa6
```

> **Note :** Les routes sans `X-Tenant-ID` dans cette documentation n'en ont pas besoin (ex: routes `/auth/`).

---

## 2. Changements breaking (à intégrer en priorité)

### 2.1 Génération automatique du code tiers ⚡ NEW

À partir de maintenant, **le champ `code` est généré automatiquement** par le backend lors de la création d'un tiers. Le front-end **ne doit plus** envoyer ni afficher de champ `code` dans les formulaires de création.

| Type de tiers | Format du code | Exemple |
|---------------|----------------|---------|
| Client | `CLI-[PREFIX_ORG]-[NNNNN]` | `CLI-YOW-00001` |
| Fournisseur | `FRN-[PREFIX_ORG]-[NNNNN]` | `FRN-YOW-00001` |
| Prospect | `PRO-[PREFIX_ORG]-[NNNNN]` | `PRO-YOW-00001` |
| Commercial | `COM-[PREFIX_ORG]-[NNNNN]` | `COM-YOW-00001` |

Le `PREFIX_ORG` est configurable dans les paramètres globaux (`GET /settings/global`).  
Le code est retourné dans l'objet créé — **affichez-le en lecture seule** dans la fiche tiers.

---

### 2.2 Champs ajoutés au modèle `ThirdParty` (Client, Fournisseur, Prospect, Commercial)

Ces 4 champs sont maintenant présents dans **tous les objets tiers** retournés par l'API.  
Le front-end doit les gérer à l'affichage :

| Champ | Type | Description |
|-------|------|-------------|
| `code` | `string` | Code unique auto-généré (lecture seule) |
| `isInternal` | `boolean` | `true` si l'objet est un tiers interne (employé) |
| `linkedMemberId` | `UUID \| null` | ID de l'employé lié (si `isInternal = true`) |
| `linkedOrganizationId` | `UUID \| null` | ID de l'organisation propriétaire du lien |

---

### 2.3 Nouveau paramètre `internal` sur `GET /api/v1/customers`

Le filtre liste clients supporte un nouveau paramètre optionnel :

```
GET /api/v1/customers?internal=true   → uniquement les tiers internes (employés)
GET /api/v1/customers?internal=false  → uniquement les clients externes
GET /api/v1/customers                 → tous (comportement inchangé)
```

---

### 2.4 Email automatique à la création d'un employé ⚡ NEW

`POST /api/v1/employees` envoie maintenant **automatiquement un email** de bienvenue à l'employé avec ses identifiants de connexion. Idem pour `POST /api/v1/employees/invite`.  
**Le front-end peut simplement informer l'utilisateur que l'email a été envoyé.**

---

## 3. Nouveaux endpoints — Tiers Internes

Un **tiers interne** est un employé qui possède également un compte client (ou fournisseur) au sein de l'organisation.

### 3.1 Lier un employé à un compte client

```http
POST /api/v1/customers/{customerId}/link-employee/{memberId}?organizationId={orgId}
```

| Paramètre | Emplacement | Type | Description |
|-----------|-------------|------|-------------|
| `customerId` | path | UUID | ID du compte client |
| `memberId` | path | UUID | ID de l'employé (`OrganizationMember.id`) |
| `organizationId` | query | UUID | ✅ Obligatoire — ID de l'organisation |

**Réponse `200` :** Objet `Customer` mis à jour avec `isInternal = true`.  
**Erreur `409`/`400` :** Si l'employé est déjà lié à un autre compte client.

---

### 3.2 Délier un employé d'un compte client

```http
DELETE /api/v1/customers/{id}/link-employee
```

**Réponse `204` :** Lien supprimé, `isInternal` repasse à `false`.

---

### 3.3 Trouver le compte client d'un employé

```http
GET /api/v1/customers/by-member/{memberId}
```

**Réponse `200` :** Objet `Customer` interne.  
**Réponse `400`** si aucun compte interne n'existe pour cet employé.

---

### 3.4 Voir le compte client d'un employé (depuis la fiche employé)

```http
GET /api/v1/employees/{id}/customer-account
```

**Réponse `200` :** Objet `Customer` lié.  
**Réponse `404` :** L'employé n'a pas de compte client interne.

---

## 4. Nouveaux endpoints — Documents justificatifs

Chaque tiers peut avoir des **documents justificatifs** attachés (registre de commerce, statuts, carte de contribuable, etc.).

### 4.1 Uploader un document pour un tiers

```http
POST /api/v1/tiers/{tierId}/documents
Content-Type: multipart/form-data
X-Tenant-ID: <UUID>
```

| Champ form | Type | Obligatoire | Description |
|------------|------|-------------|-------------|
| `file` | `File` | ✅ | Fichier à uploader (PDF, image, etc.) |
| `documentType` | `string` (enum) | ✅ | Type du document (voir valeurs ci-dessous) |
| `label` | `string` | ❌ | Libellé libre (ex: `"RC Douala 2024"`) |

**Types de documents disponibles :**

| Valeur | Description |
|--------|-------------|
| `REGISTRE_COMMERCE` | Registre de Commerce et du Crédit Mobilier |
| `STATUTS` | Statuts constitutifs / acte fondateur |
| `CARTE_CONTRIBUABLE` | Carte de contribuable / numéro fiscal |
| `POUVOIR_SIGNATAIRE` | Pouvoir donné au signataire autorisé |
| `CONTRAT` | Contrat cadre client/fournisseur |
| `BILAN_FINANCIER` | Dernier bilan / rapport annuel |
| `IDENTIFICATION` | Pièce d'identité du gérant |
| `AUTRE` | Document libre |

**Réponse `201` :**
```json
{
  "id": "uuid",
  "tierId": "uuid",
  "documentType": "REGISTRE_COMMERCE",
  "label": "RC Douala 2024",
  "storedFileId": "uuid",
  "file": {
    "id": "uuid",
    "fileName": "rc_mbouya.pdf",
    "contentType": "application/pdf",
    "size": 204800,
    "publicUrl": "/files/uuid",
    "createdAt": "2026-04-26T10:00:00Z"
  },
  "uploadedBy": "uuid",
  "uploadedAt": "2026-04-26T10:00:00Z"
}
```

---

### 4.2 Lister les documents d'un tiers

```http
GET /api/v1/tiers/{tierId}/documents
```

**Réponse `200` :** Tableau de `TierDocument` (même structure que ci-dessus, avec `file.publicUrl` pour téléchargement).

---

### 4.3 Supprimer un document

```http
DELETE /api/v1/tiers/{tierId}/documents/{documentId}
```

**Réponse `204` :** Document et fichier physique supprimés.

---

### 4.4 Télécharger un fichier (endpoint générique)

```http
GET /files/{fileId}
```

Retourne le contenu binaire du fichier avec les headers `Content-Disposition: inline`.  
Utilisez cette URL directement comme `src` d'une balise `<img>` ou lien `<a href>`.

---

## 5. Nouveaux endpoints — Pré-remplissage employé

Quand un business owner veut créer un **compte client interne pour un employé**, il doit utiliser ce flux :

### Étape 1 — Récupérer les données pré-remplies

```http
GET /api/v1/employees/{id}/customer-prefill
```

**Réponse `200` :**
```json
{
  "name": "François Bala",
  "shortName": "BALA",
  "email": "bala@organisation.cm",
  "phoneNumber": "+237677334455",
  "jobTitle": "Directeur Commercial",
  "isInternal": true,
  "linkedMemberId": "uuid-de-lemplye",
  "linkedOrganizationId": "uuid-de-lorg"
}
```

### Étape 2 — Afficher le formulaire pré-rempli

Le front-end pré-remplit le formulaire de création client avec ces données. L'utilisateur peut les compléter/corriger (`segment`, `creditLimit`, adresse, etc.).

> **Important :** Les champs `isInternal`, `linkedMemberId`, `linkedOrganizationId` doivent être envoyés tels quels dans la requête de création. L'utilisateur ne doit pas pouvoir les modifier.

### Étape 3 — Créer le compte client

```http
POST /api/v1/customers
X-Tenant-ID: <UUID>
```

```json
{
  "name": "François Bala",
  "shortName": "BALA",
  "email": "bala@organisation.cm",
  "phoneNumber": "+237677334455",
  "city": "Douala",
  "country": "CM",
  "segment": "STANDARD",
  "creditLimit": 500000,
  "isInternal": true,
  "linkedMemberId": "uuid-de-lemployé",
  "linkedOrganizationId": "uuid-de-lorg"
}
```

Le backend vérifie automatiquement l'unicité (un employé ↔ un seul compte client interne).

---

## 6. Nouveaux endpoints — Import bulk CSV/Excel

### 6.1 Télécharger le modèle CSV

```http
GET /api/v1/tiers/import/template?type=CUSTOMER
```

**Types disponibles :** `CUSTOMER`, `SUPPLIER`, `PROSPECT`, `SALESAGENT`

Retourne un fichier `.csv` avec les en-têtes correspondants au type choisi.  
**Proposez ce bouton "Télécharger le modèle" avant le bouton "Importer".**

---

### 6.2 Importer un fichier

```http
POST /api/v1/tiers/import
Content-Type: multipart/form-data
X-Tenant-ID: <UUID>
```

| Champ form | Type | Obligatoire | Description |
|------------|------|-------------|-------------|
| `file` | `File` | ✅ | Fichier `.csv` ou `.xlsx` |
| `type` | `string` | ✅ | `CUSTOMER`, `SUPPLIER`, `PROSPECT`, `SALESAGENT` |

**Réponse `200` :**
```json
{
  "totalRows": 50,
  "created": 47,
  "skipped": 3,
  "errors": [
    {
      "rowNumber": 5,
      "field": "name",
      "message": "Nom obligatoire — ligne ignorée",
      "rawValue": null
    },
    {
      "rowNumber": 23,
      "field": null,
      "message": "duplicate key value violates unique constraint...",
      "rawValue": null
    }
  ]
}
```

> **UX recommandée :** Afficher un résumé `X créés, Y erreurs` avec un tableau détaillant les lignes en erreur. Le statut HTTP est toujours `200` même si certaines lignes ont échoué — utilisez `errors.length` pour détecter les problèmes partiels.

**Colonnes CSV supportées (insensible à la casse) :**

| Colonne | Alias acceptés | Description |
|---------|----------------|-------------|
| `name` | — | Nom complet (**obligatoire**) |
| `shortName` | `short_name` | Nom court |
| `email` | — | Email |
| `phoneNumber` | `phone`, `telephone` | Téléphone |
| `address` | `adresse` | Adresse |
| `city` | `ville` | Ville |
| `country` | `pays` | Pays (ex: `CM`) |
| `taxNumber` | `nui`, `numerofiscal` | Numéro fiscal |
| `tradeRegistryNumber` | `registrecommerce`, `rc` | Registre de commerce |
| `nui` | — | NUI (14 chars, Cameroun) |
| `formeJuridique` | `forme` | SA, SARL, SAS, GIE, EI |
| `businessSector` | `secteur` | Voir enum `BusinessSector` |
| `companySize` | `taille` | Voir enum `CompanySize` |
| `website` | `siteweb` | Site web |
| `notes` | — | Notes libres |
| `contact` | — | Nom du contact principal |
| `fax` | — | Fax |
| **Clients uniquement** | | |
| `segment` | — | Voir enum `CustomerSegment` |
| `creditLimit` | `plafond` | Plafond de crédit (nombre) |
| `acquisitionChannel` | `canal` | Voir enum `AcquisitionChannel` |
| **Fournisseurs uniquement** | | |
| `paymentMode` | `modepaiement` | Voir enum `PaymentMode` |
| **Prospects uniquement** | | |
| `source` | — | Voir enum `ProspectSource` |

---

## 7. Catalogue complet des endpoints par module

### 🔐 Authentification — `/auth`

| Méthode | URL | Description | Auth |
|---------|-----|-------------|------|
| `POST` | `/auth/register` | Inscription d'un utilisateur | ❌ |
| `POST` | `/auth/login` | Connexion back-office | ❌ |
| `POST` | `/auth/portal/login` | Connexion portail tiers | ❌ |

---

### 👤 Utilisateurs — `/users`

| Méthode | URL | Description |
|---------|-----|-------------|
| `GET` | `/users/me` | Profil de l'utilisateur connecté |
| `PUT` | `/users/me/plan` | Modifier son plan tarifaire |
| `PUT` | `/users/me/onboarding` | Terminer l'onboarding |

---

### 🏢 Organisations — `/organizations`

| Méthode | URL | Description |
|---------|-----|-------------|
| `POST` | `/organizations` | Créer une organisation |
| `GET` | `/organizations/my` | Mon organisation |
| `GET` | `/organizations/{id}` | Détail d'une organisation |
| `PATCH` | `/organizations/{id}` | Modifier une organisation |
| `POST` | `/organizations/{id}/transfer/{newOwnerId}` | Transférer la propriété |

---

### 🏪 Agences — `/api/v1/agencies`

| Méthode | URL | Description |
|---------|-----|-------------|
| `GET` | `/api/v1/agencies` | Lister toutes les agences |
| `GET` | `/api/v1/agencies/active` | Agences actives uniquement |
| `GET` | `/api/v1/agencies/warehouses` | Agences avec entrepôt |
| `GET` | `/api/v1/agencies/headquarter` | Siège social |
| `GET` | `/api/v1/agencies/by-city` | Agences par ville |
| `GET` | `/api/v1/agencies/{id}` | Détail d'une agence |
| `POST` | `/api/v1/agencies` | Créer une agence |
| `PUT` | `/api/v1/agencies/{id}` | Modifier une agence |
| `PATCH` | `/api/v1/agencies/{id}/activate` | Activer |
| `PATCH` | `/api/v1/agencies/{id}/deactivate` | Désactiver |
| `DELETE` | `/api/v1/agencies/{id}` | Supprimer |

**Horaires d'agence — `/agencies/{agencyId}/schedule`**

| Méthode | URL | Description |
|---------|-----|-------------|
| `GET` | `/agencies/{agencyId}/schedule` | Horaires complets (règles + exceptions) |
| `PUT` | `/agencies/{agencyId}/schedule/regular` | Définir les horaires récurrents |
| `POST` | `/agencies/{agencyId}/schedule/exceptions` | Ajouter un jour exceptionnel |
| `DELETE` | `/agencies/{agencyId}/schedule/exceptions/{id}` | Supprimer une exception |
| `GET` | `/agencies/{agencyId}/schedule/status` | Statut ouvert/fermé en temps réel |

---

### 👨‍💼 Employés — `/api/v1/employees`

| Méthode | URL | Description | Nouveau |
|---------|-----|-------------|---------|
| `GET` | `/api/v1/employees` | Lister avec filtres et pagination | |
| `GET` | `/api/v1/employees/active` | Employés actifs uniquement | |
| `GET` | `/api/v1/employees/by-agency/{agencyId}` | Par agence | |
| `GET` | `/api/v1/employees/{id}` | Détail d'un employé | |
| `POST` | `/api/v1/employees` | Créer manuellement (envoie email) | ✅ |
| `POST` | `/api/v1/employees/invite` | Inviter par email | |
| `PUT` | `/api/v1/employees/{id}` | Modifier | |
| `PATCH` | `/api/v1/employees/{id}/activate` | Activer | |
| `PATCH` | `/api/v1/employees/{id}/deactivate` | Désactiver | |
| `DELETE` | `/api/v1/employees/{id}` | Supprimer | |
| `POST` | `/api/v1/employees/{id}/resend-invitation` | Renvoyer l'email | |
| `GET` | `/api/v1/employees/{id}/customer-account` | Compte client interne de l'employé | ✅ |
| `GET` | `/api/v1/employees/{id}/customer-prefill` | Données pré-remplies pour créer le compte client | ✅ |
| `GET` | `/api/v1/employees/roles` | Lister les rôles | |
| `GET` | `/api/v1/employees/roles/{roleId}` | Détail d'un rôle | |
| `POST` | `/api/v1/employees/roles` | Créer un rôle | |
| `PUT` | `/api/v1/employees/roles/{roleId}` | Modifier un rôle | |
| `DELETE` | `/api/v1/employees/roles/{roleId}` | Supprimer un rôle | |
| `GET` | `/api/v1/employees/permissions` | Lister toutes les permissions | |
| `GET` | `/api/v1/employees/roles/{roleId}/permissions` | Permissions d'un rôle | |
| `PUT` | `/api/v1/employees/roles/{roleId}/permissions` | Remplacer les permissions | |
| `POST` | `/api/v1/employees/roles/{roleId}/permissions` | Ajouter des permissions | |

---

### 🤝 Business Actor — `/api/v1/actors`

| Méthode | URL | Description |
|---------|-----|-------------|
| `POST` | `/api/v1/actors/onboarding` | Terminer l'onboarding (créer l'acteur) |
| `GET` | `/api/v1/actors/me` | Mon profil d'acteur |
| `GET` | `/api/v1/actors/{id}` | Profil d'un acteur |
| `PUT` | `/api/v1/actors/me` | Modifier mon profil |

---

### 👥 Clients — `/api/v1/customers`

| Méthode | URL | Description | Modifié |
|---------|-----|-------------|---------|
| `POST` | `/api/v1/customers` | Créer un client (code auto-généré) | ✅ |
| `GET` | `/api/v1/customers` | Lister avec filtres + pagination + `internal` | ✅ |
| `GET` | `/api/v1/customers/{id}` | Détail d'un client | |
| `PUT` | `/api/v1/customers/{id}` | Modifier | |
| `DELETE` | `/api/v1/customers/{id}` | Supprimer | |
| `PATCH` | `/api/v1/customers/{id}/activate` | Activer | |
| `PATCH` | `/api/v1/customers/{id}/deactivate` | Désactiver | |
| `PATCH` | `/api/v1/customers/{id}/bank-account` | Définir le n° de compte bancaire | |
| `PATCH` | `/api/v1/customers/{id}/accounting-account` | Définir le n° comptable | |
| `GET` | `/api/v1/customers/by-bank-account/{number}` | Recherche par compte bancaire | |
| `GET` | `/api/v1/customers/by-accounting-account/{number}` | Recherche par n° comptable | |
| `GET` | `/api/v1/customers/{id}/bank-accounts` | Comptes bancaires du client | |
| `POST` | `/api/v1/customers/{id}/bank-accounts` | Ajouter un compte bancaire | |
| `DELETE` | `/api/v1/customers/{id}/bank-accounts/{bankAccountId}` | Supprimer un compte | |
| `PATCH` | `/api/v1/customers/{id}/bank-accounts/{bankAccountId}/set-primary` | Définir comme principal | |
| `GET` | `/api/v1/customers/statistics` | Statistiques | |
| `GET` | `/api/v1/customers/without-accounting-account` | Sans n° comptable | |
| `GET` | `/api/v1/customers/without-bank-account` | Sans compte bancaire | |
| `POST` | `/api/v1/customers/{id}/resend-credentials` | Renvoyer identifiants portail | |
| `POST` | `/api/v1/customers/{id}/link-employee/{memberId}` | Lier un employé (tiers interne) | ✅ |
| `DELETE` | `/api/v1/customers/{id}/link-employee` | Retirer le lien employé | ✅ |
| `GET` | `/api/v1/customers/by-member/{memberId}` | Trouver le client d'un employé | ✅ |

---

### 🏭 Fournisseurs — `/api/v1/suppliers`

| Méthode | URL | Description |
|---------|-----|-------------|
| `POST` | `/api/v1/suppliers` | Créer (code auto-généré) |
| `GET` | `/api/v1/suppliers` | Lister avec filtres et pagination |
| `GET` | `/api/v1/suppliers/{id}` | Détail |
| `PUT` | `/api/v1/suppliers/{id}` | Modifier |
| `DELETE` | `/api/v1/suppliers/{id}` | Supprimer |
| `PATCH` | `/api/v1/suppliers/{id}/activate` | Activer |
| `PATCH` | `/api/v1/suppliers/{id}/deactivate` | Désactiver |
| `PATCH` | `/api/v1/suppliers/{id}/bank-account` | Définir compte bancaire |
| `PATCH` | `/api/v1/suppliers/{id}/accounting-account` | Définir n° comptable |
| `GET` | `/api/v1/suppliers/by-bank-account/{number}` | Par compte bancaire |
| `GET` | `/api/v1/suppliers/by-accounting-account/{number}` | Par n° comptable |
| `GET` | `/api/v1/suppliers/{id}/bank-accounts` | Comptes bancaires |
| `POST` | `/api/v1/suppliers/{id}/bank-accounts` | Ajouter compte bancaire |
| `DELETE` | `/api/v1/suppliers/{id}/bank-accounts/{bankAccountId}` | Supprimer compte |
| `PATCH` | `/api/v1/suppliers/{id}/bank-accounts/{bankAccountId}/set-primary` | Définir principal |
| `GET` | `/api/v1/suppliers/statistics` | Statistiques |
| `GET` | `/api/v1/suppliers/without-accounting-account` | Sans n° comptable |
| `GET` | `/api/v1/suppliers/without-bank-account` | Sans compte bancaire |
| `POST` | `/api/v1/suppliers/{id}/resend-credentials` | Renvoyer identifiants portail |

---

### 📋 Prospects — `/api/v1/prospects`

| Méthode | URL | Description |
|---------|-----|-------------|
| `POST` | `/api/v1/prospects` | Créer (code auto-généré) |
| `GET` | `/api/v1/prospects` | Lister avec filtres et pagination |
| `GET` | `/api/v1/prospects/{id}` | Détail |
| `PUT` | `/api/v1/prospects/{id}` | Modifier |
| `DELETE` | `/api/v1/prospects/{id}` | Supprimer |
| `PATCH` | `/api/v1/prospects/{id}/activate` | Activer |
| `PATCH` | `/api/v1/prospects/{id}/deactivate` | Désactiver |
| `POST` | `/api/v1/prospects/{id}/convert` | Convertir en client |
| `GET` | `/api/v1/prospects/statistics` | Statistiques |
| `GET` | `/api/v1/prospects/statistics/conversions` | Nombre de conversions |
| `GET` | `/api/v1/prospects/without-accounting-account` | Sans n° comptable |
| `GET` | `/api/v1/prospects/without-bank-account` | Sans compte bancaire |
| `POST` | `/api/v1/prospects/{id}/resend-credentials` | Renvoyer identifiants portail |

---

### 💼 Commerciaux — `/api/v1/sales-agents`

| Méthode | URL | Description |
|---------|-----|-------------|
| `POST` | `/api/v1/sales-agents` | Créer (code auto-généré) |
| `GET` | `/api/v1/sales-agents` | Lister avec filtres et pagination |
| `GET` | `/api/v1/sales-agents/{id}` | Détail |
| `PUT` | `/api/v1/sales-agents/{id}` | Modifier |
| `DELETE` | `/api/v1/sales-agents/{id}` | Supprimer |
| `PATCH` | `/api/v1/sales-agents/{id}/activate` | Activer |
| `PATCH` | `/api/v1/sales-agents/{id}/accounting-account` | Définir n° comptable |
| `PATCH` | `/api/v1/sales-agents/{id}/bank-account` | Définir compte bancaire |
| `GET` | `/api/v1/sales-agents/by-bank-account/{number}` | Par compte bancaire |
| `GET` | `/api/v1/sales-agents/by-accounting-account/{number}` | Par n° comptable |
| `GET` | `/api/v1/sales-agents/{id}/bank-accounts` | Comptes bancaires |
| `POST` | `/api/v1/sales-agents/{id}/bank-accounts` | Ajouter compte bancaire |
| `DELETE` | `/api/v1/sales-agents/{id}/bank-accounts/{bankAccountId}` | Supprimer compte |
| `PATCH` | `/api/v1/sales-agents/{id}/bank-accounts/{bankAccountId}/set-primary` | Définir principal |
| `GET` | `/api/v1/sales-agents/statistics` | Statistiques |
| `GET` | `/api/v1/sales-agents/without-accounting-account` | Sans n° comptable |
| `GET` | `/api/v1/sales-agents/without-bank-account` | Sans compte bancaire |
| `POST` | `/api/v1/sales-agents/{id}/resend-credentials` | Renvoyer identifiants portail |

---

### 📄 Documents justificatifs — `/api/v1/tiers/{tierId}/documents` ✅ NOUVEAU

| Méthode | URL | Description |
|---------|-----|-------------|
| `POST` | `/api/v1/tiers/{tierId}/documents` | Uploader un document (multipart) |
| `GET` | `/api/v1/tiers/{tierId}/documents` | Lister les documents |
| `DELETE` | `/api/v1/tiers/{tierId}/documents/{documentId}` | Supprimer un document |

> `{tierId}` = l'ID du tiers concerné, quel que soit son type (client, fournisseur, prospect, commercial).

---

### 📥 Import bulk — `/api/v1/tiers/import` ✅ NOUVEAU

| Méthode | URL | Description |
|---------|-----|-------------|
| `GET` | `/api/v1/tiers/import/template?type=CUSTOMER` | Télécharger le modèle CSV |
| `POST` | `/api/v1/tiers/import` | Importer un fichier CSV ou XLSX |

---

### 🌐 Portail tiers — `/api/v1/portal`

| Méthode | URL | Description |
|---------|-----|-------------|
| `GET` | `/api/v1/portal/dashboard` | Tableau de bord du tiers connecté |
| `GET` | `/api/v1/portal/me` | Mon profil tiers |
| `PATCH` | `/api/v1/portal/me` | Modifier mon profil (nom, téléphone, adresse) |
| `POST` | `/api/v1/portal/change-password` | Changer de mot de passe |
| `GET` | `/api/v1/portal/bank-accounts` | Mes comptes bancaires |

---

### ⚙️ Paramètres — `/settings`

| Méthode | URL | Description |
|---------|-----|-------------|
| `GET` | `/settings/global` | Paramètres globaux de l'organisation |
| `PUT` | `/settings/global` | Modifier les paramètres globaux |
| `GET` | `/settings/agency/{agencyId}` | Paramètres d'une agence |
| `PUT` | `/settings/agency/{agencyId}` | Modifier les paramètres d'une agence |

---

### 📊 Audit — `/system-audits`

| Méthode | URL | Description |
|---------|-----|-------------|
| `GET` | `/system-audits/me` | Mes activités |
| `GET` | `/system-audits/organization` | Activités de l'organisation |

---

### 📁 Fichiers — `/files`

| Méthode | URL | Description |
|---------|-----|-------------|
| `POST` | `/files` | Uploader un fichier (générique) |
| `GET` | `/files/{id}` | Télécharger / afficher un fichier |

---

### 🗺️ Points d'intérêt — `/pois`

| Méthode | URL | Description |
|---------|-----|-------------|
| `GET` | `/pois` | Lister tous les POIs |
| `POST` | `/pois` | Créer un POI |
| `POST` | `/pois/link` | Lier une agence à un POI |
| `DELETE` | `/pois/link` | Délier |

---

### 🎯 Actions CRM — `/api/v1/actions`

| Méthode | URL | Description |
|---------|-----|-------------|
| `POST` | `/api/v1/actions` | Créer une action CRM |
| `GET` | `/api/v1/actions` | Lister (filtres par entité, utilisateur) |
| `GET` | `/api/v1/actions/{id}` | Détail |
| `PATCH` | `/api/v1/actions/{id}` | Modifier |
| `DELETE` | `/api/v1/actions/{id}` | Supprimer |

---

## 8. Modèles de données importants

### ThirdParty (base commune — clients, fournisseurs, prospects, commerciaux)

```typescript
interface ThirdParty {
  id: string;              // UUID
  tenantId: string;        // UUID
  agencyId?: string;       // UUID
  code: string;            // Auto-généré : CLI-YOW-00001 [LECTURE SEULE]

  // Identité
  name: string;            // Obligatoire
  shortName?: string;
  description?: string;

  // Légal / fiscal
  taxNumber?: string;      // NUI
  tradeRegistryNumber?: string;
  vatNumber?: string;
  nui?: string;            // 14 chars, Cameroun
  formeJuridique?: string; // SA, SARL, SAS, GIE, EI, Autre

  // Comptabilité
  accountingAccount?: string;
  bankAccountNumber?: string;

  // Classification
  type?: ThirdPartyType;
  businessSector?: BusinessSector;
  companySize?: CompanySize;

  // Contact
  email?: string;
  phoneNumber?: string;
  fax?: string;
  website?: string;
  contact?: string;        // Nom du contact principal
  preferredChannel?: PreferredChannel;

  // Adresse
  address?: string;
  addressComplement?: string;
  postalCode?: string;
  city?: string;
  country?: string;        // Code ISO 2 lettres : CM, FR, SN...

  // Média
  logoUrl?: string;
  notes?: string;

  // Tiers interne [NOUVEAUX CHAMPS]
  isInternal: boolean;
  linkedMemberId?: string;        // UUID de l'employé lié
  linkedOrganizationId?: string;  // UUID de l'organisation

  // Système
  active: boolean;
  createdAt: string;       // ISO 8601
  updatedAt: string;       // ISO 8601
}
```

### Customer (extension de ThirdParty)

```typescript
interface Customer extends ThirdParty {
  segment?: CustomerSegment;
  creditLimit?: number;
  acquisitionChannel?: AcquisitionChannel;
  customerVatNumber?: string;
  vatSubject?: boolean;
  retailSale?: boolean;
  semiWholesale?: boolean;
  wholesale?: boolean;
  superWholesale?: boolean;
  ohadaType?: string;       // ORDINARY, SIMPLE
  siret?: string;
  familleClient?: string;
}
```

### Supplier (extension de ThirdParty)

```typescript
interface Supplier extends ThirdParty {
  paymentMode?: PaymentMode;
}
```

### Prospect (extension de ThirdParty)

```typescript
interface Prospect extends ThirdParty {
  source?: ProspectSource;
  potential?: ProspectPotential;
  dateConversion?: string;   // ISO 8601 — rempli si converti en client
}
```

### PageResponse<T> (pagination)

```typescript
interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
  first: boolean;
  last: boolean;
}
```

### TierDocument

```typescript
interface TierDocument {
  id: string;
  tierId: string;
  documentType: TierDocumentType;
  label?: string;
  storedFileId: string;
  file: {
    id: string;
    fileName: string;
    contentType: string;
    size: number;
    publicUrl: string;     // ex: "/files/uuid" — utiliser pour src ou href
    createdAt: string;
  };
  uploadedBy: string;
  uploadedAt: string;
}
```

### TierImportResult

```typescript
interface TierImportResult {
  totalRows: number;
  created: number;
  skipped: number;
  errors: Array<{
    rowNumber: number;
    field?: string;
    message: string;
    rawValue?: string;
  }>;
}
```

### OrganizationMember (Employé)

```typescript
interface OrganizationMember {
  id: string;
  organizationId: string;
  userId: string;
  userEmail: string;
  userFirstName: string;
  userLastName: string;
  phoneNumber?: string;
  agencyId?: string;
  agencyName?: string;
  jobTitle?: string;
  department?: string;
  employmentType?: EmploymentType;
  roleId?: string;
  roleName?: string;
  permissions: string[];
  isActive: boolean;
  joinedAt: string;
  updatedAt: string;
}
```

### BankAccount

```typescript
interface BankAccount {
  id: string;
  thirdPartyId: string;
  label?: string;
  bankName?: string;
  iban?: string;
  swiftBic?: string;
  currency: string;         // ex: "XAF"
  isPrimary: boolean;
}
```

---

## 9. Valeurs d'énumérations

### `BusinessSector`
`AGRICULTURE`, `MINING`, `MANUFACTURING`, `ENERGY`, `CONSTRUCTION`, `COMMERCE`, `TRANSPORT`, `IT`, `FINANCE`, `REAL_ESTATE`, `HEALTH`, `EDUCATION`, `TOURISM`, `TELECOM`, `MEDIA`, `OTHER`

### `CompanySize`
`MICRO`, `SME`, `MEDIUM`, `LARGE`, `ENTERPRISE`

### `CustomerSegment`
`PREMIUM`, `STANDARD`, `ECONOMY`, `RESELLER`, `INDIVIDUAL`, `CORPORATE`

### `AcquisitionChannel`
`WEB`, `REFERRAL`, `RECOMMENDATION`, `COLD_CALL`, `TRADE_FAIR`, `PROSPECT_CONVERSION`, `OTHER`

### `PaymentMode`
`CASH`, `BANK_TRANSFER`, `CHECK`, `MOBILE_MONEY`, `CREDIT`, `OTHER`

### `ProspectSource`
`WEB`, `REFERRAL`, `TRADE_FAIR`, `COLD_CALL`, `SOCIAL_MEDIA`, `EMAIL_CAMPAIGN`, `OTHER`

### `ProspectPotential`
`HOT`, `WARM`, `COLD`

### `EmploymentType`
`FULL_TIME`, `PART_TIME`, `CONTRACTOR`, `INTERN`, `CONSULTANT`

### `TierDocumentType`
`REGISTRE_COMMERCE`, `STATUTS`, `CARTE_CONTRIBUABLE`, `POUVOIR_SIGNATAIRE`, `CONTRAT`, `BILAN_FINANCIER`, `IDENTIFICATION`, `AUTRE`

### `TierImportType`
`CUSTOMER`, `SUPPLIER`, `PROSPECT`, `SALESAGENT`

### `PreferredChannel`
`EMAIL`, `SMS`, `PHONE`, `WHATSAPP`, `POSTAL`

---

## 10. Flux d'intégration — cas d'usage clés

### Flux A — Créer un tiers (client standard)

```
1. Afficher formulaire de création
   → Ne pas afficher le champ "Code" (il est auto-généré)
   
2. POST /api/v1/customers  (avec X-Tenant-ID)
   → Réponse contient le "code" généré : "CLI-YOW-00001"
   
3. Afficher le code en lecture seule dans la fiche créée
4. Afficher confirmation : "Un email a été envoyé à {email}"
```

---

### Flux B — Créer un tiers interne (employé → compte client)

```
1. Dans la fiche employé, bouton "Créer compte client"
   
2. GET /api/v1/employees/{id}/customer-prefill
   → Récupère les données pré-remplies
   
3. Afficher formulaire pré-rempli
   → Champs "isInternal", "linkedMemberId", "linkedOrganizationId" cachés mais inclus
   → Utilisateur complète : segment, creditLimit, etc.
   
4. POST /api/v1/customers  avec les données + champs internes
   → Le backend vérifie l'unicité (1 employé = 1 compte interne max)
   → Code auto-généré : "CLI-YOW-00042"
   
5. Afficher dans la fiche employé un badge "Tiers interne" + lien vers la fiche client
```

---

### Flux C — Upload de document justificatif

```
1. Dans la fiche tiers, onglet "Documents"
   
2. GET /api/v1/tiers/{tierId}/documents
   → Lister les documents existants avec leurs URLs
   
3. Bouton "Ajouter un document"
   → Sélectionner type (dropdown), libellé optionnel, fichier
   
4. POST /api/v1/tiers/{tierId}/documents  (multipart)
   → Réponse : TierDocument avec file.publicUrl
   
5. Afficher le document dans la liste
   → Bouton "Voir" → lien <a href="/files/{fileId}">
   → Bouton "Supprimer" → DELETE /api/v1/tiers/{tierId}/documents/{documentId}
```

---

### Flux D — Import en masse CSV/Excel

```
1. Page "Import de tiers"
   
2. Sélectionner le type (CUSTOMER, SUPPLIER, etc.)
   
3. Bouton "Télécharger le modèle"
   → GET /api/v1/tiers/import/template?type=CUSTOMER
   → Propose le fichier CSV à remplir
   
4. Utilisateur remplit le fichier et le sélectionne
   
5. Bouton "Lancer l'import"
   → POST /api/v1/tiers/import  (multipart: file + type)
   → Afficher un spinner pendant le traitement
   
6. Afficher le résultat :
   ✅ {created} tiers créés
   ⚠️ {skipped} lignes ignorées
   
   Si errors.length > 0 :
   → Tableau avec n° de ligne, champ, message d'erreur
   → Bouton "Exporter les erreurs" (CSV côté front)
```

---

### Flux E — Connexion portail tiers

```
1. Formulaire login portail (séparé du back-office)
   
2. POST /auth/portal/login  { email, password }
   → Réponse : { token, tierProfile: { id, name, type, ... } }
   
3. Stocker le token, rediriger vers le portail
   
4. GET /api/v1/portal/me  → profil du tiers connecté
5. GET /api/v1/portal/bank-accounts  → ses comptes bancaires
```

---

> **Questions / Clarifications :** Slack `#comops-backend` ou ouvrir une issue sur le dépôt.  
> **Swagger interactif :** Accessible sur `/swagger-ui.html` quand le serveur tourne en local.
