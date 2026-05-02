# Backend — Modifications à faire
> Module Organisation & Module Tiers  
> Date : 2026-04-25 | Basé sur l'audit frontend ↔ backend  
> Priorité : P0 = bloquant / P1 = important / P2 = amélioration

---

## Module Organisation

### [P0] 1. `CreateOrganizationRequest` — DTO incomplet

**Problème :** Le DTO Java n'a que 4 champs (`name, serviceType, email, description`). L'entité `Organization` en base possède bien tous les champs supplémentaires, mais ils sont silencieusement ignorés à la réception de la requête.

**Champs à ajouter dans `CreateOrganizationRequest.java` :**

```java
private String websiteUrl;
private String socialNetwork;      // JSON stringifié { facebook, linkedin, twitter }
private String legalForm;          // ex : "SARL", "SA", "GIE", "EI", "SAS"
private String ceoName;
private String businessRegistrationNumber;   // N° registre commerce
private String taxNumber;
private BigDecimal capitalShare;
private Integer yearFounded;
private Integer numberOfEmployees;
```

Le même DTO est utilisé pour la création ET la mise à jour (`PATCH /organizations/{id}`) — les mêmes champs doivent être pris en compte dans `updateOrganization()`.

---

### [P0] 2. `OrganizationMember` — Réponse DTO incomplète

**Problème :** Le DTO de réponse généré (`OrganizationMember`) ne retourne que :  
`id, organizationId, userId, userEmail, userFirstName, userLastName, agencyId, agencyName, roleId, roleName, joinedAt, active`

Les champs suivants sont stockés en base (les `InviteEmployeeCommand` / `CreateEmployeeCommand` les acceptent déjà) mais **ne sont pas sérialisés dans la réponse** :

```java
// À ajouter dans la classe OrganizationMemberResponse (ou l'entité mappée vers la réponse)
private String phoneNumber;
private String jobTitle;
private String department;
private EmploymentType employmentType;  // FULL_TIME | PART_TIME | CONTRACTOR | INTERN
private String roleDescription;
private List<String> permissions;       // liste des actions ex: ["CUSTOMER:CREATE", "REPORT:VIEW_LOCAL"]
private Instant updatedAt;
```

**Impact :** La page Employés et la fiche employé ne peuvent pas afficher le poste, le département, le type de contrat sans ce fix.

---

### [P1] 3. `BusinessActor` — Avatar / photo manquant

**Problème :** Le modèle `BusinessActor` n'a pas de champs pour la photo de profil.

**Champs à ajouter dans `BusinessActorEntity.java` :**

```java
private String photoId;    // UUID du fichier (FilesService)
private String photoUri;   // URL publique
```

**Flow :** `POST /files` → reçoit `{ id, publicUrl }` → `PUT /api/v1/actors/me` avec `{ photoId }` → backend résout l'URL et la stocke dans `photoUri`.

---

### [P1] 4. `PUT /api/v1/employees/roles/{roleId}` — Endpoint manquant

**Problème :** La liste des endpoints rôles n'a que `POST /roles` (créer) et `DELETE /roles/{roleId}` (supprimer). Il n'existe pas d'endpoint pour **modifier** un rôle existant (nom, description).

**À créer :**

```
PUT /api/v1/employees/roles/{roleId}
Body : { "name": "...", "description": "..." }
Response 200 → Role
```

---

### [P1] 5. `GET /api/v1/employees` — Filtres et pagination manquants

**Problème :** L'endpoint retourne la liste complète sans aucun filtre ni pagination.

**Query params à ajouter :**

| Param | Type | Description |
|---|---|---|
| `search` | String | Recherche sur prénom, nom, email |
| `agencyId` | UUID | Filtre par agence |
| `active` | Boolean | Filtre statut actif/inactif |
| `roleId` | UUID | Filtre par rôle |
| `employmentType` | Enum | FULL\_TIME / PART\_TIME / CONTRACTOR / INTERN |
| `page` | Integer | Numéro de page (0-based) |
| `size` | Integer | Taille de page (défaut : 50) |

**Réponse paginée** (Spring `Page<OrganizationMember>`) :
```json
{
  "content": [ ... ],
  "totalElements": 134,
  "totalPages": 3,
  "number": 0,
  "size": 50
}
```

---

### [P1] 6. Audits — Pagination et filtres manquants

**Problème :** `GET /api/v1/audits` (ou endpoint équivalent) retourne tout sans pagination.

**Query params à ajouter :**

| Param | Type | Description |
|---|---|---|
| `action` | String | LOGIN, CREATE, UPDATE, DELETE, CONVERT |
| `entityType` | String | CUSTOMER, SUPPLIER, EMPLOYEE, ORGANIZATION |
| `userId` | UUID | Filtre par utilisateur |
| `from` | ISO Date | Plage de dates début |
| `to` | ISO Date | Plage de dates fin |
| `page` | Integer | |
| `size` | Integer | défaut 50 |

---

---

## Module Tiers

### [P0] 7. `Supplier.paymentMode` — Enum incomplet (**bug 400 en production**)

**Problème :** Le frontend envoie `CASH` et `MOBILE_MONEY` — ces valeurs n'existent pas dans l'enum Java → le backend retourne **400 Bad Request** silencieusement.

**Enum Java actuel :**
```java
public enum PaymentMode {
    TRANSFER, CHECK, DRAFT
}
```

**Enum corrigé :**
```java
public enum PaymentMode {
    TRANSFER,      // Virement bancaire
    CHECK,         // Chèque
    DRAFT,         // Traite commerciale
    CASH,          // Espèces
    MOBILE_MONEY   // Mobile Money (Orange Money, MTN MoMo…)
}
```

> `DRAFT` est conservé — il correspond aux traites commerciales utilisées dans le contexte B2B camerounais.

---

### [P1] 8. `Supplier.mainProductType` — Enum trop restrictif

**Problème :** Le backend a 3 valeurs (`ELECTRONICS, HARDWARE, SOFTWARE`) mais la réalité du marché camerounais est beaucoup plus large. Le frontend traite déjà ce champ comme du texte libre (`ProduitPrincipal = string`).

**Option recommandée — transformer en String :**  
Supprimer l'enum `MainProductType` et remplacer par un `String mainProductType` sur l'entité.  
Simple, flexible, pas de migration de données complexe.

**Option alternative — étendre l'enum :**
```java
public enum MainProductType {
    ELECTRONICS, HARDWARE, SOFTWARE,
    FOOD_BEVERAGE,        // Alimentation / Boissons
    CONSTRUCTION,         // Matériaux de construction
    OFFICE_SUPPLIES,      // Fournitures de bureau
    MEDICAL_SUPPLIES,     // Fournitures médicales
    TEXTILES,             // Textile / Habillement
    SERVICES,             // Prestations de services
    OTHER
}
```

---

### [P1] 9. `SalesAgent.matricule` — Champ manquant

**Problème :** La liste des commerciaux affiche la colonne "Matricule" (`c.matricule`) et le formulaire a un champ Matricule, mais `SalesAgent` en backend n'a pas ce champ.

**À ajouter dans `SalesAgentEntity.java` :**
```java
private String matricule;   // ex : "COM-2024-007"
```

**À ajouter dans les DTOs :**
- `SalesAgentRequest` : `private String matricule;`
- `SalesAgentResponse` / `SalesAgent` : `private String matricule;`

---

### [P1] 10. `ThirdParty` — Champs additionnels manquants

Les formulaires frontend envoient ces champs qui n'existent pas sur l'entité `ThirdParty` de base :

| Champ | Type Java | Applicable à | Remarque |
|---|---|---|---|
| `fax` | String | Tous | Numéro de fax |
| `contact` | String | Tous | Nom du contact principal (personne physique) |
| `nui` | String | Tous | Numéro d'Identification Unique (Cameroun) — 14 chars |
| `formeJuridique` | String | Tous | SA, SARL, SAS, GIE, EI, Autre |
| `familleClient` | String | Customer uniquement | Catégorie client ex : "Grossiste", "Revendeur" |
| `familleProspect` | String | Prospect uniquement | Catégorie prospect |
| `siret` | String | Customer uniquement | Code identification entreprise |

**Où modifier :**
- `ThirdPartyEntity.java` (ou la classe mère) pour `fax`, `contact`, `nui`, `formeJuridique`
- `CustomerEntity.java` pour `familleClient` et `siret`
- `ProspectEntity.java` pour `familleProspect`
- Les DTOs de création/mise à jour correspondants

---

### [P1] 11. `POST /api/v1/prospects/{id}/convert` — Logique incomplète

**Problème :** L'endpoint convertit le prospect en client mais n'exploite pas automatiquement le canal d'acquisition.

**Comportement actuel :**  
Crée un `Customer` à partir des données du `Prospect`.

**Comportement attendu :**
1. Créer le `Customer` avec **`acquisitionChannel = PROSPECT_CONVERSION`** automatiquement (valeur déjà présente dans l'enum `AcquisitionChannel` ✅)
2. Marquer le `Prospect` comme converti : ajouter les champs `converted = true` et `convertedAt = Instant.now()` au `ProspectEntity`
3. Retourner le `Customer` créé (status 201)

**Champs à ajouter sur `ProspectEntity.java` :**
```java
private boolean converted = false;
private Instant convertedAt;
private UUID convertedCustomerId;  // lien vers le Customer créé
```

---

### [P2] 12. Filtres et pagination sur tous les endpoints de liste tiers

**Problème :** `GET /api/v1/customers`, `/suppliers`, `/prospects`, `/sales-agents` retournent l'intégralité des enregistrements. Avec quelques centaines de tiers, les performances vont se dégrader.

**Query params communs à tous les endpoints :**

| Param | Type | Description |
|---|---|---|
| `search` | String | Recherche par nom, email, code |
| `active` | Boolean | Filtre statut actif/inactif |
| `city` | String | Filtre par ville |
| `businessSector` | Enum | IT / FINANCE / HEALTH / INDUSTRY / COMMERCE |
| `page` | Integer | 0-based |
| `size` | Integer | défaut 50 |

**Query params spécifiques :**

```
GET /api/v1/customers?segment=COMPANY&acquisitionChannel=WEB
GET /api/v1/prospects?potential=HIGH&source=RECOMMENDATION
GET /api/v1/suppliers?paymentMode=TRANSFER
GET /api/v1/sales-agents?agentType=INTERNAL
```

**Réponse :** `Page<T>` Spring standard (voir item 5 pour le format JSON).

---

### [P0] 13. API Actions CRM — Entièrement manquante

**Problème :** Les actions planifiées (relances, RDV, demandes de devis, réclamations) sont stockées dans le store Zustand du frontend — elles sont **perdues à chaque rechargement de page**. C'est le cœur du suivi commercial ; cette donnée doit impérativement être persistée côté backend.

**Endpoints à créer :**

```
POST   /api/v1/actions                              — créer une action
GET    /api/v1/actions?entityId=&entityType=        — actions d'un tiers
GET    /api/v1/actions?assignedTo=&status=PENDING   — mes actions à faire
PATCH  /api/v1/actions/{id}                         — modifier statut/date/note
DELETE /api/v1/actions/{id}                         — supprimer
```

**Modèle `TiersActionEntity.java` :**
```java
private UUID id;
private UUID organizationId;     // tenant
private UUID entityId;           // ID du tiers lié
private String entityType;       // CUSTOMER | SUPPLIER | PROSPECT | SALES_AGENT
private String type;             // RELANCE_PAIEMENT | DEMANDE_DEVIS | RDV_CLIENT | RECLAMATION | LIVRAISON | AUTRE
private String title;
private String content;
private Instant scheduledDate;
private String status;           // PENDING | DONE | CANCELLED
private String effect;           // IMMEDIATE | DEFERRED
private String notificationMethod; // EMAIL | SMS | APP
private UUID assignedUserId;
private Instant createdAt;
private Instant completedAt;     // null si pas encore terminée
```

**Header requis :** `X-Tenant-ID` pour isoler les actions par organisation.

---

## Récapitulatif par priorité

| # | Module | Modification | Priorité | Effort estimé |
|---|---|---|---|---|
| 7 | Tiers | `Supplier.paymentMode` — ajouter CASH, MOBILE_MONEY | **P0** | 30 min |
| 13 | Tiers | API Actions CRM (nouveau module) | **P0** | 2–3 jours |
| 1 | Organisation | `CreateOrganizationRequest` — 9 champs manquants | **P0** | 1h |
| 2 | Organisation | `OrganizationMember` réponse — 6 champs manquants | **P0** | 1h |
| 11 | Tiers | Conversion prospect → client — auto `PROSPECT_CONVERSION` + `convertedAt` | **P1** | 2h |
| 9 | Tiers | `SalesAgent.matricule` — champ manquant | **P1** | 1h |
| 10 | Tiers | ThirdParty — `fax`, `contact`, `nui`, `formeJuridique`, `familleClient`, `siret` | **P1** | 2h |
| 4 | Organisation | `PUT /roles/{id}` — endpoint manquant | **P1** | 1h |
| 3 | Organisation | `BusinessActor` — `photoId` / `photoUri` | **P1** | 1h |
| 5 | Organisation | Employés — filtres + pagination | **P1** | 2h |
| 8 | Tiers | `Supplier.mainProductType` — transformer en String | **P1** | 1h |
| 6 | Organisation | Audits — filtres + pagination | **P1** | 1h |
| 12 | Tiers | Filtres + pagination sur toutes les listes tiers | **P2** | 3h |

---

*Rédigé le 2026-04-25 — Branch: `gestion-tiers-backend`*
