# Audit — Module Organisation & Gestion des Tiers
> Référentiel de qualité cible : Odoo 17 (modules Contacts, CRM, Achats)
> Date : 2026-04-25 | Rédigé par : Claude Code

---

## Sommaire
1. [État actuel par sous-module](#1-état-actuel-par-sous-module)
2. [Lacunes UX critiques](#2-lacunes-ux-critiques)
3. [Bugs & incohérences techniques](#3-bugs--incohérences-techniques)
4. [Ce qu'il faut construire — Frontend](#4-ce-quil-faut-construire--frontend)
5. [Ce qu'il faut construire — Backend (propre à ces modules)](#5-ce-quil-faut-construire--backend-propre-à-ces-modules)
6. [Points d'intégration inter-modules](#6-points-dintégration-inter-modules)
7. [Roadmap priorisée](#7-roadmap-priorisée)

---

## 1. État actuel par sous-module

### 1.1 Organisation
| Fonctionnalité | État | Remarque |
|---|---|---|
| Création organisation (onboarding) | ✅ Fait | Via `/onboarding` |
| Affichage infos org (settings/company) | ⚠️ Partiel | Utilise encore `getGeneralOptions()` (ancien API) au lieu de `OrganizationsService` |
| Édition infos organisation | ⚠️ Partiel | `CompanySettingsView` — champs du vieux modèle (currency, taxRate) pas ceux du nouveau modèle `Organization` |
| Logo organisation | ❌ Absent | `Organization.logoId / logoUri` existent en backend, non câblés |
| Transfert de propriété | ❌ Absent | `OrganizationsService.transferOwnership()` existe, aucune UI |
| Statut / activation org | ❌ Absent | Champ `active` sur le modèle, non exposé |
| Infos légales complètes | ❌ Absent | `businessRegistrationNumber`, `taxNumber`, `legalForm`, `capitalShare`, `ceoName`, `yearFounded` non affichés |

### 1.2 Agences
| Fonctionnalité | État | Remarque |
|---|---|---|
| Liste des agences | ❌ Absent | `AgenciesService.getAgencies()` existe, aucune page settings/agencies |
| Créer une agence | ❌ Absent | `AgenciesService.createAgency()` existe, aucune UI |
| Éditer une agence | ❌ Absent | |
| Désactiver/activer une agence | ❌ Absent | |
| Logo agence | ❌ Absent | `Agency.logoId / logoUri` existent |
| Siège social (HQ) | ❌ Absent | `getHeadquarter()` existe, non exploité |
| Entrepôts | ❌ Absent | `getAllWarehouses()` existe, non exploité (lié module stock) |
| Agence dans la fiche employé | ✅ Fait | Dropdown dans UserForm |
| Agence dans NewUserDialog | ✅ Fait | Dropdown dans SharedFields |

### 1.3 Business Actor
| Fonctionnalité | État | Remarque |
|---|---|---|
| Création (onboarding) | ✅ Fait | Via `/onboarding` step 1 |
| Afficher mon profil BA | ❌ Absent | `getMyProfile()` existe, aucune page settings |
| Éditer mon profil BA | ❌ Absent | `updateProfile()` existe, aucune UI |
| Photo / avatar BA | ❌ Absent | Champs absents du modèle backend (à ajouter) |
| NIU / N° Registre Commerce | ❌ Absent | Champs `niu`, `tradeRegistryNumber` non exposés dans l'UI |

### 1.4 Employés & Rôles
| Fonctionnalité | État | Remarque |
|---|---|---|
| Liste employés | ✅ Fait | UserManagementView |
| Inviter un employé (email) | ✅ Fait | NewUserDialog tab "Invitation" |
| Créer directement (avec MDP) | ✅ Fait | NewUserDialog tab "Création directe" |
| Éditer rôle / agence / poste | ✅ Fait | UserForm |
| Activer / Désactiver | ✅ Fait | UserForm |
| Supprimer | ✅ Fait | UserForm + confirmation |
| Renvoyer invitation | ✅ Fait | UserForm |
| Filtrer par rôle / agence / statut | ❌ Absent | Recherche text only |
| Profil détaillé de l'employé | ❌ Absent | Fiche employé avec historique, actions, photo |
| Photo employé / avatar | ❌ Absent | `User.avatarId / avatarUri` absent du backend |
| Tri de la liste | ❌ Absent | |
| Export liste employés | ❌ Absent | |
| Pagination | ❌ Absent | Charge tout en mémoire |
| Gestion des rôles | ✅ Fait | RolesManagementView avec permissions groupées |
| Création de rôle | ✅ Fait | CreateRoleDialog |
| Assignation permissions | ✅ Fait | RoleForm avec toggles par ressource |
| Rôles "système" non supprimables | ❌ Absent | N'importe quel rôle peut être supprimé |
| Audit des accès | ✅ Partiel | Page audit existe, 100 entrées max, pas de pagination |

### 1.5 Tiers — Vue d'ensemble
| Fonctionnalité | État | Remarque |
|---|---|---|
| Hub tiers (`/tiers`) | ✅ Fait | Cartes modules + tiers récents |
| Listes clients/fourn/comm/prospects | ✅ Fait | DataTable avec recherche |
| Création (dialog) | ✅ Fait | CreateTierDialog — 4 tabs |
| Édition (dialog) | ✅ Fait | EditTierDialog — 4 tabs |
| Fiches détaillées (`/tiers/[type]/[id]`) | ✅ Fait | UI complète avec onglets |
| Stats tiers (`/tiers/stats`) | ✅ Fait (local) | Calculs sur données en mémoire, non backend |
| Actions CRM (`/tiers/actions`) | ✅ Fait (local) | Store Zustand — **perdu au reload de page** |
| Complétude (`/tiers/completude`) | ✅ Fait (local) | |
| Import CSV/Excel | ❌ Absent | |
| Export CSV/Excel | ❌ Absent | |
| Recherche globale cross-tiers | ❌ Absent | |
| Tags / étiquettes | ❌ Absent | |
| Détection de doublons | ❌ Absent | |
| Fusion de doublons | ❌ Absent | |
| Archiver (soft delete) | ❌ Absent | Seulement désactiver |
| Historique des modifications | ❌ Absent | Qui a modifié quoi, quand |

### 1.6 Fiche Client (`/tiers/clients/[id]`)
| Onglet | État | Dépendance |
|---|---|---|
| Infos générales | ✅ Données réelles | Backend `CustomerManagementService` |
| Actions planifiées | ⚠️ Local only | Backend `POST /actions` manquant |
| Devis | ⚠️ Local only | Backend `POST /quotes` manquant |
| Bons de livraison | ⚠️ Local only | Backend `POST /delivery-notes` manquant |
| Factures | ⚠️ Local only | Module **facturation** (collègue) |
| Paiements | ⚠️ Local only | Module **banking** (collègue) |
| Produits / Historique achats | ⚠️ Local only | Backend `GET /product-history` manquant |
| Compte comptable | ✅ Backend réel | `defineAccountingAccount3` + module **comptabilité** |
| Comptes bancaires | ✅ Backend réel | `getBankAccounts2` |

### 1.7 Fiche Fournisseur (`/tiers/fournisseurs/[id]`)
Même état que client. Bons d'achat, factures, paiements = local only.

### 1.8 Fiche Prospect (`/tiers/prospects/[id]`)
| Fonctionnalité | État | Remarque |
|---|---|---|
| Infos de base | ✅ Données réelles | |
| Probabilité de conversion | ✅ Fait (local) | Non persistée backend (`probability` existe sur le modèle) |
| Convertir en client | ✅ UI Prête | `convertProspectToCustomer()` câblé — **à vérifier côté backend** |
| Descendre un client en prospect | ✅ UI Prête (`downgrade-to-prospect-dialog`) | Logique locale uniquement |
| Notes / Commentaires | ⚠️ Local only | Champ `notes` existe sur modèle `Prospect` |

### 1.9 Fiche Commercial (`/tiers/commerciaux/[id]`)
| Onglet | État | Remarque |
|---|---|---|
| Infos de base | ✅ Données réelles | |
| Commissions | ⚠️ Local only | Backend `GET /commissions?agentId=` manquant |
| Affaires / Deals | ⚠️ Local only | Backend `GET /deals?agentId=` manquant |
| Paiements commission | ⚠️ Local only | Backend `GET /commissions/payments` manquant |

---

## 2. Lacunes UX critiques

### 2.1 Pas de persistance des Actions CRM
**Impact : Élevé.** Les actions planifiées (relances, RDV, demandes de devis) sont stockées dans le store Zustand en mémoire. Un simple rechargement de page vide tout. C'est le cœur du CRM — cette donnée doit être persistée en backend.

### 2.2 Page Settings/Company utilise l'ancien modèle
**Impact : Élevé.** `CompanySettingsView` lit/écrit `getGeneralOptions()` (ancien endpoint `generalOptions/main`) qui n'existe probablement plus ou retourne un vieux modèle. La vraie organisation est gérée par `OrganizationsService`. La page doit être reécrite pour utiliser `OrganizationsService.getMyOrganizations()[0]` + `updateOrganization()`.

### 2.3 Aucune page de gestion des Agences
**Impact : Élevé.** Sans UI pour créer des agences, les dropdowns "Agence" dans les formulaires employés et tiers sont vides. Cela bloque l'affectation des employés à des sites.

### 2.4 Aucune page profil Business Actor
**Impact : Moyen.** Après l'onboarding, l'utilisateur ne peut plus consulter ni modifier son profil Business Actor (NIU, adresse, registre de commerce).

### 2.5 URL de l'API comptabilité hardcodée
**Impact : Élevé.** Deux endroits dans le code utilisent `http://10.179.122.11:8081/api/accounting/comptes/generate` en dur :
- `lib/tiers/store.ts` ligne 10
- `components/tiers/assign-compte-dialog.tsx` ligne 55

`lib/api.ts` définit `ACCOUNTING_API_URL = process.env.NEXT_PUBLIC_ACCOUNTING_API_URL || "http://localhost:8081/api"` — la constante existe mais n'est **pas utilisée** par le store et la dialog. En prod ou en changeant de machine, tout rompt silencieusement.

### 2.6 Données des onglets des fiches = mock
**Impact : Élevé.** Les onglets Devis, Bons de livraison, Paiements, Produits affichent `0 entrée` ou des données issues de `types/tiers.ts` locaux. L'utilisateur voit une UI riche mais vide. Il faut soit :
a) Relier aux vrais endpoints quand ils existent
b) Ou masquer les onglets vides avec un message "Disponible prochainement"

### 2.7 Pas de "smart buttons" (à la Odoo)
**Impact : Moyen.** Sur Odoo, en haut de chaque fiche partenaire, on voit des boutons cliquables : `📄 3 Factures`, `📦 5 Commandes`, `💰 2 Paiements en attente`. C'est un pattern de navigation essentiel pour que l'utilisateur navigue rapidement vers les documents liés. Les fiches tiers ont les onglets mais pas ce résumé en en-tête.

### 2.8 Recherche et filtres insuffisants
**Impact : Moyen.** La liste tiers a une recherche textuelle simple. Il manque :
- Filtres par statut (actif/inactif)
- Filtres par secteur d'activité, taille, ville
- Filtres par employé assigné
- Tri par colonnes
- Sauvegarde de filtres courants ("Mes clients actifs à Douala")

### 2.9 Pas d'import/export
**Impact : Moyen.** Aucun moyen d'importer un fichier CSV/Excel de clients existants, ni d'exporter la liste. C'est bloquant pour une mise en production avec des données existantes.

### 2.10 Pagination absente partout
**Impact : Moyen.** L'intégralité des tiers est chargée en mémoire. Avec 500+ clients, les performances vont se dégrader significativement.

### 2.11 Pas de vue Kanban pour les Prospects
**Impact : Moyen.** Sur Odoo CRM, la vue pipeline Kanban des prospects est le cœur de l'expérience commerciale (colonnes par étape : Nouveau → Qualifié → Proposition → Gagné). La liste plate actuelle ne convient pas pour piloter un pipeline commercial.

### 2.12 Pas de chatter / journal d'activité
**Impact : Moyen.** Sur Odoo, chaque fiche a un "chatter" : notes internes, historique des emails envoyés, log des modifications, mentions d'équipiers. Sans ça, la collaboration sur un dossier tiers est impossible.

### 2.13 Aucune indication de dernière modification
**Impact : Faible.** Les modèles ont `createdAt` / `updatedAt` mais les fiches n'affichent pas "Créé le X par Y / Modifié le Z par W".

---

## 3. Bugs & incohérences techniques

### 3.1 URL accounting hardcodée vs env var
```typescript
// lib/tiers/store.ts ligne 10 — MAUVAIS
const ACCOUNTING_API = 'http://10.179.122.11:8081/api/accounting/comptes/generate'

// components/tiers/assign-compte-dialog.tsx ligne 55 — MAUVAIS
const response = await fetch('http://10.179.122.11:8081/api/accounting/comptes/generate', ...)

// Ce qui devrait être utilisé (déjà défini dans lib/api.ts)
export const ACCOUNTING_API_URL = process.env.NEXT_PUBLIC_ACCOUNTING_API_URL || "http://localhost:8081/api"
```
**Fix** : Remplacer les deux occurrences par `${ACCOUNTING_API_URL}/accounting/comptes/generate`.

### 3.2 Types tiers.ts avec vieilles valeurs d'enum
```typescript
// types/tiers.ts — OBSOLÈTE
export type SecteurActivite = 'TRADE' | 'INDUSTRY' | 'CONSTRUCTION' | 'SERVICES' | 'AGRICULTURE' | 'TRANSPORT' | 'IT' | 'FINANCE' | 'HEALTH' | 'OTHER'
export type TailleEntreprise = 'MICRO' | 'SMALL' | 'MEDIUM' | 'LARGE'

// Valeurs réelles du backend
// businessSector : IT | FINANCE | HEALTH | INDUSTRY | COMMERCE
// companySize    : MICRO | SME | ETI | LARGE
```
Ces types obsolètes sont encore référencés dans plusieurs pages — ils peuvent induire des bugs silencieux si jamais une valeur stale est relue depuis le store.

### 3.3 Settings/company sur l'ancien API
`app/(dashboard)/settings/company/page.tsx` appelle `getGeneralOptions()` (endpoint `/generalOptions/main`) qui n'est plus le modèle organisation. Le `CompanySettingsView` travaille donc sur un objet `GeneralOptions { companyName, address, currency, taxRate }` et non `Organization`. Tout changement sauvegardé via cette page ne modifie pas la vraie organisation.

### 3.4 Données des fiches tiers viennent du store (pas du backend live)
Si l'utilisateur ouvre directement `/tiers/clients/abc123` sans avoir chargé la liste (depuis un bookmark ou un lien partagé), le store est vide → page "Client introuvable". Il faut un fallback `CustomerManagementService.getCustomer(id)` côté page.

### 3.5 CanalAcquisition `PROSPECT_CONVERSION` manquant dans le formulaire
```typescript
// Customer.acquisitionChannel (backend)
WEB | NETWORK | RECOMMENDATION | PROSPECT_CONVERSION

// Zod schema create/edit dialog (frontend)
z.enum(['WEB', 'NETWORK', 'RECOMMENDATION']) // manque PROSPECT_CONVERSION
```

### 3.6 `paymentMode` Fournisseur — enum DRAFT absent dans le formulaire
```typescript
// Supplier.paymentMode (backend)
TRANSFER | CHECK | DRAFT  // DRAFT = Traite commerciale

// Zod schema edit-tier-dialog
z.enum(['TRANSFER', 'CHECK', 'CASH', 'MOBILE_MONEY']) // DRAFT manquant, CASH/MOBILE_MONEY superflus
```

---

## 4. Ce qu'il faut construire — Frontend

### 4.1 [P0] Corriger l'URL accounting hardcodée
**Fichiers** : `lib/tiers/store.ts`, `components/tiers/assign-compte-dialog.tsx`
Utiliser `ACCOUNTING_API_URL` depuis `lib/api.ts`.

### 4.2 [P0] Réécrire la page Settings/Company
**Fichier** : `app/(dashboard)/settings/company/page.tsx` + `components/settings/company-settings-view.tsx`
- Lire l'organisation via `OrganizationsService.getMyOrganizations()`
- Écrire via `OrganizationsService.updateOrganization(id, patch)`
- Champs : nom, type de service, email, description, forme juridique, capital, immatriculation, TVA, site web, réseaux sociaux, logo

### 4.3 [P0] Créer la page Gestion des Agences
**Route** : `app/(dashboard)/settings/agencies/page.tsx`
**Composant** : `components/settings/agencies-management-view.tsx`
- Liste des agences (type badge : HQ/WAREHOUSE/POS/OFFICE, statut actif/inactif)
- Créer une agence (form : nom, type, adresse, ville, téléphone, email, horaires)
- Éditer / désactiver / supprimer
- `AgenciesService` est 100% prêt côté service

### 4.4 [P0] Créer la page Profil Business Actor
**Route** : `app/(dashboard)/settings/business-actor/page.tsx`
- Afficher les infos : nom, NIU, N° registre commerce, adresse, téléphone, description
- Éditer via `BusinessActorsService.updateProfile()`

### 4.5 [P1] Persister les Actions CRM en backend
**Dépend du backend** (item 5.1 ci-dessous).
Quand l'endpoint existe :
- `action-dialog.tsx` : appel `POST /api/v1/actions` au lieu de `updateTier()`
- Pages actions/tiers : appel `GET /api/v1/actions?entityId=` au lieu de `tiers.flatMap(t => t.actions)`
- Store : supprimer le champ `actions` des types locaux `TiersClient`, `TiersFournisseur`, etc.

### 4.6 [P1] Vue Kanban Pipeline pour les Prospects
**Route** : ajouter un toggle Vue/Kanban sur `app/(dashboard)/tiers/prospects/page.tsx`
- Colonnes : Nouveau → Contacté → Qualifié → Proposition → Négociation → Gagné / Perdu
- Carte : nom prospect, potentiel badge (LOW→STRATEGIC), probabilité, commercial assigné
- Drag & drop entre colonnes = `PATCH /prospects/{id}` avec nouveau statut

### 4.7 [P1] Fallback API dans les pages de fiche tiers
**Fichiers** : `clients/[id]/page.tsx`, `fournisseurs/[id]/page.tsx`, etc.
Ajouter un `useEffect` qui appelle le service si le tier n'est pas dans le store :
```typescript
const tier = useTiersStore(t => t.tiers.find(x => x.id === id))
useEffect(() => {
  if (!tier) CustomerManagementService.getCustomer(id).then(...)
}, [id])
```

### 4.8 [P1] Smart buttons en en-tête des fiches
En haut de chaque fiche, ajouter des badges cliquables qui scroll vers l'onglet concerné :
`[📄 Factures: 0]  [💸 Paiements: 0]  [📦 Bons: 0]  [✅ Actions: 3]`
Les compteurs seront 0 jusqu'à ce que les modules billing/banking exposent leurs données.

### 4.9 [P1] Filtres & tri sur les listes tiers
Sur toutes les pages liste, ajouter :
- Filtre statut : Actif / Inactif / Tous
- Filtre ville
- Filtre secteur d'activité
- Tri par nom, date de création, ville

### 4.10 [P2] Import/Export CSV
- Bouton "Exporter CSV" sur chaque liste tiers (client-side, depuis le store)
- Bouton "Importer CSV" avec mapping de colonnes et aperçu avant import

### 4.11 [P2] Filtres avancés dans la liste Employés
- Filtre par rôle, agence, statut (actif/inactif), type de contrat
- Compteur affiché "X employés"

### 4.12 [P2] "Créé le / Modifié le" sur les fiches
Afficher en bas de chaque fiche : `Créé le 12/01/2026 · Dernière modification le 24/04/2026`

### 4.13 [P2] Masquer les onglets vides avec message clair
Au lieu d'afficher un tableau vide, afficher un état "vide" avec :
- Un icône
- Un message explicatif ("Les factures apparaîtront ici une fois le module Facturation activé")
- Éventuellement un bouton d'action

---

## 5. Ce qu'il faut construire — Backend (propre à ces modules)

### 5.1 [P0] API Actions CRM
Endpoint central du CRM — bloque la persistance de toutes les actions planifiées.

```
POST   /api/v1/actions                     — créer une action
GET    /api/v1/actions?entityId=&entityType= — liste pour un tiers
PATCH  /api/v1/actions/{id}                — modifier (statut, date, note)
DELETE /api/v1/actions/{id}
GET    /api/v1/actions?assignedTo=&status= — mes actions du jour (vue globale)
```
```json
{
  "id": "uuid",
  "entityId": "uuid",
  "entityType": "CUSTOMER | SUPPLIER | PROSPECT | AGENT",
  "type": "RELANCE_PAIEMENT | DEMANDE_DEVIS | RDV_CLIENT | RECLAMATION | LIVRAISON | AUTRE",
  "title": "string",
  "content": "string",
  "scheduledDate": "ISO date",
  "status": "PENDING | DONE | CANCELLED",
  "effect": "IMMEDIATE | DEFERRED",
  "notificationMethod": "EMAIL | SMS | APP",
  "assignedUserId": "uuid",
  "createdAt": "ISO date"
}
```

### 5.2 [P0] Champs photos / logos manquants
Ajouter sur les modèles :

| Entité | Champs |
|---|---|
| `Customer`, `Supplier`, `SalesAgent`, `Prospect` | `logoId?: string`, `logoUri?: string` |
| `BusinessActor` | `photoId?: string`, `photoUri?: string` |
| `User` | `avatarId?: string`, `avatarUri?: string` |

Flow : `POST /files` (existe) → reçoit `{ id, publicUrl }` → `PATCH /entity/{id}` avec `{ logoId }`.

### 5.3 [P1] API Notes / Commentaires
```
GET    /api/v1/notes?entityId=&entityType=
POST   /api/v1/notes
DELETE /api/v1/notes/{id}
```
```json
{
  "entityId": "uuid",
  "entityType": "CUSTOMER | SUPPLIER | PROSPECT | AGENT",
  "content": "string",
  "authorId": "uuid",
  "isInternal": true,
  "createdAt": "ISO date"
}
```

### 5.4 [P1] API Affaires / Deals
```
GET    /api/v1/deals?agentId=
POST   /api/v1/deals
PATCH  /api/v1/deals/{id}
PATCH  /api/v1/deals/{id}/status  (WON | LOST | IN_PROGRESS)
GET    /api/v1/deals/{id}/commissions
```

### 5.5 [P1] API Commissions
```
GET    /api/v1/commissions?agentId=
POST   /api/v1/commissions         — enregistrer un versement
PATCH  /api/v1/commissions/{id}/status  (PAID | PENDING | CANCELLED)
GET    /api/v1/commissions/summary?agentId=  — total dû / payé / en attente
```

### 5.6 [P1] API Documents attachés aux tiers
```
GET    /api/v1/documents?entityId=&entityType=
POST   /api/v1/documents   — { entityId, entityType, fileId, label, type }
DELETE /api/v1/documents/{id}
```
Types : `CONTRACT | RIB | ID_CARD | TAX_CERT | TRADE_REGISTRY | OTHER`

### 5.7 [P1] Champs enrichis sur les modèles existants

| Modèle | Champs manquants |
|---|---|
| `Customer` | `balance` (solde courant), `paymentTermDays`, `tags[]`, `assignedUserId` |
| `Supplier` | `balance`, `paymentTermDays`, `tags[]`, `rating` (1-5) |
| `Prospect` | `estimatedValue`, `nextFollowUpDate`, `assignedUserId`, `stage` (pipeline) |
| `SalesAgent` | `targetAmount`, `commissionRate` (%), `tags[]` |
| `Organization` | `defaultVatRate`, `invoicePrefix`, `fiscalYearStart` |

### 5.8 [P2] API Devis (Quotes)
```
GET    /api/v1/quotes?customerId=
POST   /api/v1/quotes
PUT    /api/v1/quotes/{id}
PATCH  /api/v1/quotes/{id}/status  (DRAFT | SENT | ACCEPTED | REJECTED | EXPIRED)
DELETE /api/v1/quotes/{id}
GET    /api/v1/quotes/{id}/pdf     — génération PDF
```

### 5.9 [P2] API Bons de Livraison / Bons d'Achat
```
GET    /api/v1/delivery-notes?customerId=
POST   /api/v1/delivery-notes
PATCH  /api/v1/delivery-notes/{id}/status  (DRAFT | DELIVERED | PARTIAL | CANCELLED)
```

### 5.10 [P2] Endpoint de vérification doublon
```
GET /api/v1/customers/check-duplicate?name=&email=&phone=
```
Retourne les tiers potentiellement dupliqués avant création.

### 5.11 [P2] Historique produits par tiers
```
GET /api/v1/product-history?entityId=&entityType=
```
Pour afficher dans l'onglet "Produits" des fiches : derniers produits achetés / vendus.

### 5.12 [P2] Stats temps réel par tiers
```
GET /api/v1/customers/{id}/stats   — { totalInvoiced, totalPaid, balance, invoiceCount }
GET /api/v1/agents/{id}/stats      — { dealsWon, dealsPending, totalCommission, paidCommission }
```

---

## 6. Points d'intégration inter-modules

### 6.1 Module Facturation (collègue)
Le frontend attend les données suivantes dans l'onglet "Factures" des fiches tiers :

```typescript
// Appel attendu
GET /api/v1/billing/invoices?customerId={id}
GET /api/v1/billing/invoices?supplierId={id}  // pour les fournisseurs

// Réponse attendue
[{
  id, number, status, totalHT, totalTTC, vatRate,
  issueDate, dueDate, customerId, supplierId,
  paidAt?, cancelledAt?
}]
```

**Smart button** attendu dans l'en-tête des fiches :
```
GET /api/v1/billing/invoices/count?customerId={id}
→ { total: 12, pending: 2, overdue: 1 }
```

**À préparer côté frontend** : un composant `<InvoicesTab customerId={id} />` qui appelle le module billing directement avec le `customerId`. L'URL de base sera `FACTURATION_API_URL` (déjà définie dans `lib/api.ts`).

### 6.2 Module Banking (collègue)
Le frontend attend pour l'onglet "Paiements" :

```typescript
// Appel attendu
GET /api/v1/banking/transactions?entityId={id}&entityType=CUSTOMER

// Réponse attendue
[{
  id, date, amount, mode, reference, status,
  entityId, entityType, invoiceId?
}]
```

Les **comptes bancaires** des tiers sont déjà gérés côté backend principal (`getBankAccounts2`, `addBankAccount2`). Le module banking doit utiliser ces `bankAccountNumber` comme référence pour les virements.

**Solde courant** :
```
GET /api/v1/banking/balance?entityId={id}
→ { balance: 150000, currency: "XAF" }
```

### 6.3 Module Comptabilité (collègue)
L'intégration comptable existe partiellement :
- `defineAccountingAccount3/4` → persiste le numéro de compte sur le tiers ✅
- `ACCOUNTING_API_URL` définie dans `lib/api.ts` ✅ (mais mal utilisée — voir bug 3.1)

**Ce que le module comptabilité doit exposer pour les fiches tiers** :
```
GET  ACCOUNTING_API_URL/accounting/comptes/generate
     Body: { tierId, tierType, name, organizationId }
     → { code: "411001" }   — déjà en place ✅

GET  ACCOUNTING_API_URL/accounting/accounts/{accountCode}/balance
     → { debit: X, credit: Y, solde: Z }   — pour afficher le solde comptable
```

### 6.4 Variables d'environnement à harmoniser
```bash
# .env.local — ces variables doivent être documentées et utilisées partout
NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
NEXT_PUBLIC_ACCOUNTING_API_URL=http://localhost:8081/api
NEXT_PUBLIC_FACTURATION_API_URL=http://localhost:8082/api
NEXT_PUBLIC_BANKING_API_URL=http://localhost:8083/api
```

**Actions requises** :
1. Remplacer le hardcode `http://10.179.122.11:8081` par `NEXT_PUBLIC_ACCOUNTING_API_URL`
2. Créer un fichier `.env.example` documentant toutes les variables
3. S'assurer que chaque module collègue connaît ces ports et les respecte

---

## 7. Roadmap priorisée

### Sprint 1 — Fondations (blockers)
| # | Action | Effort | Impact |
|---|---|---|---|
| 1 | Fix URL accounting hardcodée (store.ts + assign-compte-dialog) | 15 min | Critique |
| 2 | Page Settings/Company → migrer vers OrganizationsService | 3h | Élevé |
| 3 | Page Settings/Agencies — créer UI complète | 4h | Élevé |
| 4 | Page Settings/Business Actor — afficher et éditer le profil | 2h | Moyen |
| 5 | Backend : API Actions CRM (`/api/v1/actions`) | Backend | Critique |

### Sprint 2 — Qualité des données
| # | Action | Effort | Impact |
|---|---|---|---|
| 6 | Fallback API dans les fiches tiers (charge depuis backend si store vide) | 2h | Élevé |
| 7 | Corriger les enums obsolètes dans `types/tiers.ts` | 1h | Moyen |
| 8 | Fix `acquisitionChannel` PROSPECT_CONVERSION manquant | 30 min | Faible |
| 9 | Fix `paymentMode` DRAFT fournisseur | 30 min | Faible |
| 10 | Backend : ajouter `logoId/photoId/avatarId` sur les modèles | Backend | Élevé |

### Sprint 3 — Expérience utilisateur
| # | Action | Effort | Impact |
|---|---|---|---|
| 11 | Câbler Actions CRM sur l'API (après backend sprint 1) | 3h | Critique |
| 12 | Filtres & tri sur les listes tiers | 3h | Élevé |
| 13 | Smart buttons en en-tête des fiches | 2h | Élevé |
| 14 | Messages "vide" sur les onglets sans données | 1h | Moyen |
| 15 | Vue Kanban pipeline Prospects | 5h | Élevé |
| 16 | Filtres employés par rôle/agence/statut | 1h | Moyen |

### Sprint 4 — Connectivité inter-modules
| # | Action | Effort | Impact |
|---|---|---|---|
| 17 | Composant `<InvoicesTab>` câblé sur FACTURATION_API_URL | 3h | Élevé |
| 18 | Composant `<PaymentsTab>` câblé sur BANKING_API_URL | 3h | Élevé |
| 19 | Solde comptable dans les fiches (via ACCOUNTING_API_URL) | 2h | Élevé |
| 20 | Fichier `.env.example` + doc ports | 30 min | Moyen |

### Sprint 5 — Fonctionnalités avancées
| # | Action | Effort | Impact |
|---|---|---|---|
| 21 | Import CSV tiers | 4h | Élevé |
| 22 | Export CSV tiers | 1h | Moyen |
| 23 | Notes / Commentaires sur les fiches | 3h | Élevé |
| 24 | Documents attachés | 3h | Moyen |
| 25 | Détection de doublons à la création | 2h | Moyen |

---

## Résumé exécutif

La plateforme a une **architecture solide et une UI bien construite** — les fiches tiers, les formulaires, la navigation sont de qualité. Le gap principal par rapport à Odoo est que **les données transactionnelles (actions, factures, paiements, devis) ne sont pas encore persistées côté backend**, ce qui donne l'impression d'une UI vide.

**3 actions immédiates pour débloquer la valeur :**
1. **Fix URL accounting hardcodée** — 15 minutes, impact direct sur la génération de comptes
2. **Page Agences** — sans agences créées, les dropdowns sont vides dans tout le module employés
3. **API Actions CRM** (backend) — le cœur du suivi commercial, actuellement perdu au reload

Une fois ces 3 points réglés + les modules billing/banking connectés, la plateforme atteindra un niveau de confort opérationnel comparable à Odoo pour la gestion des tiers et de l'organisation.
