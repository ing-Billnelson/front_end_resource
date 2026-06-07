# Guide des workflows API — IWM Backend

> Backend monolithe modulaire (architecture hexagonale). Ce document décrit **l'ordre d'utilisation des endpoints par cas d'usage**, reconstruit à partir du contrat OpenAPI exposé en exécution (`/v3/api-docs`) et de la logique métier des modules.
>
> - **Base URL (local)** : `http://localhost:8080`
> - **Swagger UI** : `http://localhost:8080/swagger-ui.html`
> - **Contrat OpenAPI** : `http://localhost:8080/v3/api-docs`
> - **Volume** : ~70 contrôleurs, ~1 000 opérations.

---

## 🚀 POINT D'ENTRÉE — à lire en premier (pour le front-end)

> Cette section donne le **tout premier appel**, dans l'ordre, avec des **payloads testés en réel** contre l'API. Si tu ne lis qu'une section, c'est celle-ci.

### Règle n°1 — TOUT `/api/auth/*` exige les identifiants de l'application cliente
Avant même de parler d'utilisateur, **chaque appel d'authentification** doit porter **2 en-têtes** d'application cliente, sinon → `401 Not Authenticated`.

| En-tête | Valeur (profil `test-memory`) |
|---|---|
| `X-Client-Id` | `test-client` |
| `X-Api-Key` | `test-key` |

> En production, ces valeurs viennent de la configuration de l'application cliente (`iwm.security.client-applications.*`). Le front les stocke comme **secrets d'application** (pas par utilisateur).

**Dans Swagger** : bouton **`Authorize`** → renseigner **ClientId** = `test-client` et **ApiKey** = `test-key` (laisser **BearerAuth** vide pour l'instant) → **Authorize**.

### Règle n°2 — `tenantId` ≠ `organizationId`
- **`tenantId`** = la **cloison de données** (l'« espace client » isolé). Identifiant racine. Un tenant peut contenir **plusieurs** organisations. Il est gravé dans le JWT (claim `tid`) et appliqué automatiquement à presque tous les endpoints.
- **`organizationId`** = une organisation **à l'intérieur** d'un tenant (id propre généré par le back).
- ⚠️ **Le front ne met jamais le `tenantId` dans le body** des endpoints métier : il est lu **du token**.

### Le premier appel dépend du scénario d'inscription

#### Scénario A — « Je crée ma propre organisation » (nouveau venu, base vierge)
👉 **Ne pas envoyer de `tenantId`** : si `tenantId` **et** `signUpSelectionToken` sont absents, **le serveur génère le tenant lui-même** (garantit l'unicité, ne fait pas confiance au client). Le front n'a donc **rien** à générer.

```
POST /api/auth/sign-up
Headers: X-Client-Id: test-client | X-Api-Key: test-key | Content-Type: application/json
```
```json
{
  "firstName": "Aminata",
  "lastName": "Diallo",
  "username": "aminata.diallo",
  "email": "aminata.diallo@bantucommerce.cm",
  "phoneNumber": "+237690112233",
  "password": "Douala2026!",
  "accountType": "BUSINESS",
  "businessType": "RETAIL"
}
```
- ✅ Renvoie `success:true`, un `accessToken` **directement** (pas de login séparé), et le `tenantId` généré dans `data.tenantId`.
- ⚠️ `accountType` doit valoir **`PROSPECT`** ou **`BUSINESS`** (jamais `INDIVIDUAL`). Si `BUSINESS`, fournir `businessType` (ex. `RETAIL`).
- ℹ️ Tu **peux** encore fournir un `tenantId` explicite (UUID v4) si tu veux le maîtriser côté client — mais ce n'est plus nécessaire ni recommandé.
- 🧹 Laisse **vides** les champs optionnels de l'exemple Swagger (`captchaVerificationToken`, `signUpSelectionToken`, `contextId`, `socialProvider`, `externalSubject`, `onboardingData`) : leur valeur par défaut `"string"` provoque des `400` (ex. *Invalid captcha verification token*).

#### Scénario B — « Je rejoins une organisation existante »
👉 Le front ne génère **rien** ; il part du **code de l'organisation**. Le `tenantId` est résolu **côté serveur**.
```
1) POST /api/auth/discover-sign-up-contexts   { "organizationCode": "ACME" }
   → renvoie { selectionToken, contexts:[{ contextId, organizationName, ... }] }
2) POST /api/auth/sign-up                      { "signUpSelectionToken": "...", "contextId": "...", "firstName": ..., "password": ... }
   → le serveur déduit le tenantId du token signé
```

### Enchaînement complet (du zéro à un appel métier)
| # | Appel | En-têtes requis | But |
|---|---|---|---|
| 1 | **Authorize** (Swagger) avec `X-Client-Id` + `X-Api-Key` | — | Débloquer `/api/auth/*` |
| 2 | `POST /api/auth/sign-up` (Scénario A ou B) | ClientId + ApiKey | Créer le 1er compte → reçoit `accessToken` |
| 3 | (optionnel) `POST /api/auth/login` puis `discover-contexts` → `select-context` | ClientId + ApiKey | Reconnexion ultérieure / multi-organisation |
| 4 | **Authorize** → coller l'`accessToken` dans **BearerAuth** | — | S'authentifier en tant qu'utilisateur |
| 5 | `POST /api/organizations` | Bearer | Créer l'organisation **dans son tenant** (tenantId pris du token) |
| 6 | Tout endpoint métier (tiers, produits, ventes…) | Bearer | Travailler |

### Tableau de synthèse « d'où vient le `tenantId` ? »
| Situation | Qui fournit le `tenantId` | Comment |
|---|---|---|
| Créer une nouvelle organisation (1er compte) | **Le serveur (auto)** | `tenantId` **omis** dans `sign-up` → généré côté serveur (`UUID.randomUUID()`) |
| Rejoindre une organisation existante | **Le back** | déduit du `signUpSelectionToken` (via `organizationCode`) |
| Tout appel une fois connecté | **Le token (JWT `tid`)** | jamais dans le body |

### Connexion d'un utilisateur déjà inscrit (rappels)
| # | Appel | But |
|---|---|---|
| 1 | `POST /api/auth/login` `{ principal, password }` | Authentifier ; si **une seule** organisation → `accessToken` direct |
| 2 | `POST /api/auth/discover-contexts` `{ principal, password }` | Si **plusieurs** organisations → `selectionToken` + liste |
| 3 | `POST /api/auth/select-context` `{ selectionToken, contextId, organizationId }` | Choisir l'organisation → `accessToken` final |

---

## 0. Préambule — sécurité, en-têtes et conventions

### Schémas de sécurité
| Schéma | Type | Emplacement | Usage |
|---|---|---|---|
| `BearerAuth` | JWT `Authorization: Bearer <accessToken>` | header | **Cas normal** : appels utilisateur après connexion |
| `ClientId` | `X-Client-Id` | header | **Obligatoire sur tout `/api/auth/*`** + appels serveur-à-serveur |
| `ApiKey` | `X-Api-Key` | header | **Obligatoire sur tout `/api/auth/*`** + appels serveur-à-serveur |

> ⚠️ **Piège n°1 du front** : sans `X-Client-Id` + `X-Api-Key`, les endpoints d'authentification renvoient `401 Not Authenticated` (même `sign-up`/`login`). Voir le **Point d'entrée** ci-dessus. Les endpoints **métier** (après connexion), eux, utilisent le **Bearer** token.

### Notions transverses
- **Tenant / Organisation** : le contexte (tenant + organisation) est porté par le JWT (claims `tid` / org). La plupart des endpoints **filtrent automatiquement sur le tenant du token** — ne jamais passer `tenantId` dans le body. Voir « Règle n°2 » du Point d'entrée.
- **Pagination** : les endpoints de liste acceptent généralement `?page=&size=&sort=`.
- **Recherche** : suffixe `/search` (filtres en query params).
- **Statistiques** : suffixe `/statistics`.
- **Réactif** : l'API est non-bloquante (WebFlux) ; le comportement REST reste standard.

### Ordre macro recommandé (vue d'ensemble)
1. **Authentification & identité** → obtenir un token.
2. **Organisation & gouvernance** → créer l'organisation, agences, rôles, services souscrits.
3. **Référentiels** → tiers, produits, plan comptable, banques.
4. **Opérations courantes** → ventes, facturation, caisse, inventaire, comptabilité, trésorerie.
5. **Pilotage** → rapports, observabilité, audit.

---

## 1. Authentification & Identité

> Point d'entrée **obligatoire**. Tout le reste exige un `Bearer` token valide.

### 1.1 Parcours d'inscription puis connexion (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/auth/captcha` | Obtenir un challenge captcha (anti-bot) |
| 2 | POST | `/api/auth/captcha/verify` | Vérifier le captcha → jeton de vérification |
| 3 | POST | `/api/auth/discover-sign-up-contexts` | Découvrir les contextes d'inscription possibles |
| 4 | POST | `/api/auth/sign-up` | **Inscription publique** (self-service) |
| 4b | POST | `/api/auth/register` | Création de compte (rattaché à un `actorId` existant) |
| 5 | POST | `/api/auth/email-verification/request` | Envoyer l'e-mail de vérification |
| 6 | POST | `/api/auth/email-verification/confirm` | Confirmer l'e-mail |
| 7 | POST | `/api/auth/phone-verification/request` | Envoyer le SMS de vérification |
| 8 | POST | `/api/auth/phone-verification/confirm` | Confirmer le téléphone |

### 1.2 Connexion (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/auth/identify` | Identifier le principal (e-mail/login/téléphone) |
| 2 | POST | `/api/auth/login` | Authentifier `principal + password` → `LoginResponse` (accessToken si contexte unique) |
| 3 | POST | `/api/auth/discover-contexts` | Si plusieurs organisations : liste des contextes + `selectionToken` |
| 4 | POST | `/api/auth/select-context` | Choisir `contextId`/`organizationId` → `ContextualLoginResponse` (token final) |
| 5 | POST | `/api/auth/login/mfa/confirm` | Confirmer le MFA si exigé à la connexion |

### 1.3 OTP / MFA / mot de passe
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/auth/otp` | Demander un OTP |
| POST | `/api/auth/otp/verify` | Vérifier un OTP |
| POST | `/api/auth/mfa/enable` | Activer le MFA |
| POST | `/api/auth/mfa/confirm` | Confirmer l'activation MFA |
| POST | `/api/auth/mfa/disable` | Désactiver le MFA |
| POST | `/api/auth/forgot-password` | Mot de passe oublié (déclenche l'e-mail) |
| POST | `/api/auth/password-reset/issue` | Émettre un jeton de réinitialisation |
| POST | `/api/auth/reset-password` | Réinitialiser le mot de passe |

### 1.4 Cycle de vie de session
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/auth/refresh` | Rafraîchir l'access token |
| POST | `/api/auth/logout` | Invalider la session |

### 1.5 OAuth2 / OIDC (intégrations & SSO)
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET | `/.well-known/openid-configuration` | Découverte OIDC |
| GET | `/.well-known/oauth-authorization-server` | Métadonnées du serveur d'autorisation |
| GET | `/.well-known/jwks.json` | Clés publiques (validation JWT) |
| POST | `/oauth2/token` | Obtenir un token (flux machine) |
| POST | `/oauth2/introspect` | Introspecter un token |
| GET/POST | `/oauth2/userinfo` | Infos utilisateur du token |

### 1.6 Profil & onboarding utilisateur
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET | `/api/users/me` | Mon compte |
| PUT | `/api/users/me/onboarding` | Avancer l'onboarding |
| PUT | `/api/users/me/identity-onboarding` | Onboarding d'identité |
| PUT | `/api/users/me/plan` | Choisir/changer mon plan |

### 1.7 Applications clientes (admin server-to-server)
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/POST | `/api/client-applications` | Lister / créer une application cliente |
| PATCH | `/api/client-applications/{clientApplicationId}` | Modifier |
| POST | `/api/client-applications/{clientApplicationId}/rotate-secret` | Faire tourner le secret |
| POST | `/api/client-applications/{clientApplicationId}/revoke` | Révoquer |
| GET/POST | `/api/client-applications/plans` | Gérer les plans d'API |
| PATCH/DELETE | `/api/client-applications/plans/{planCode}` | Modifier / supprimer un plan |

---

## 2. Organisations & Gouvernance

> Après l'auth, on crée et configure l'organisation, ses agences, ses rôles et ses services souscrits.

### 2.1 Cycle de vie de l'organisation (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/organizations` | Créer une organisation |
| 2 | GET | `/api/organizations/my` | Mes organisations |
| 3 | POST | `/api/organizations/{organizationId}/approve` | Approuver (workflow validation) |
| – | POST | `/api/organizations/{organizationId}/reject` | Rejeter |
| – | POST | `/api/organizations/{organizationId}/suspend` | Suspendre |
| – | POST | `/api/organizations/{organizationId}/reopen` | Rouvrir |
| – | POST | `/api/organizations/{organizationId}/close` | Fermer |
| – | POST | `/api/organizations/{organizationId}/transfer/{newOwnerId}` | Transférer la propriété |
| – | GET/PATCH | `/api/organizations`, `/api/organizations/{organizationId}`, `/api/organizations/search` | Lister / détail / modifier / rechercher |

### 2.2 Structure de l'organisation
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/POST | `/api/organizations/{organizationId}/domains` | Domaines d'activité |
| GET/POST | `/api/organizations/{organizationId}/activities` | Activités |
| GET/POST | `/api/organizations/{organizationId}/actors` | Acteurs rattachés |
| GET/POST | `/api/organizations/{organizationId}/certifications` | Certifications |
| GET | `/api/business-domains` · POST | Référentiel des domaines métier |

### 2.3 Agences (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/organizations/{organizationId}/agencies` | Créer une agence |
| 2 | POST | `/api/organizations/{organizationId}/agencies/{agencyId}/activate` | Activer |
| – | POST | `.../agencies/{agencyId}/suspend` · `.../close` | Suspendre / fermer |
| – | GET/PATCH | `/api/organizations/{organizationId}/agencies[/{agencyId}]` | Lister / modifier |
| – | GET/POST | `/api/agencies/{agencyId}/affiliations` · `/domains` | Affiliations / domaines d'agence |

### 2.4 Horaires & ouverture
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET | `/api/agencies/{agencyId}/schedule` · `/status` | Horaires & statut courant |
| PUT | `/api/agencies/{agencyId}/schedule/regular` | Horaires réguliers |
| POST/DELETE | `/api/agencies/{agencyId}/schedule/exceptions[/{exceptionId}]` | Exceptions (jours fériés…) |
| GET/POST | `/api/organizations/opening-hours[...]` | Heures d'ouverture (org/agence) |

### 2.5 Carnet d'adresses organisation/agence
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/POST/DELETE | `/api/organizations/{organizationId}/addresses[...]` · `/contacts[...]` | Adresses & contacts org |
| GET/POST/DELETE | `/api/agencies/{agencyId}/addresses[...]` · `/contacts[...]` | Adresses & contacts agence |

### 2.6 Services & abonnements commerciaux (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | GET | `/api/organizations/services/catalog` · `/packs` | Catalogue de services / packs |
| 1b | GET | `/api/organizations/commercial-subscriptions/catalog` | Catalogue d'abonnements |
| 2 | POST | `/api/organizations/{organizationId}/services` | Souscrire un service |
| 3 | PATCH | `/api/organizations/{organizationId}/services/{serviceCode}/quota` | Ajuster le quota |
| – | DELETE | `/api/organizations/{organizationId}/services/{serviceCode}` | Résilier |
| – | POST | `/api/organizations/{organizationId}/commercial-subscriptions` | Souscrire un abonnement |
| – | POST/PATCH/DELETE | `/api/organizations/commercial-subscriptions/plans[/{planCode}]` | Gérer les plans |

### 2.7 Administration : rôles, permissions, utilisateurs
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | GET | `/api/administration/permissions` | Lister les permissions disponibles |
| 2 | GET | `/api/administration/role-templates` | Modèles de rôles |
| 3 | POST | `/api/administration/roles` · `/roles/defaults` | Créer un rôle / rôles par défaut |
| 4 | PUT | `/api/administration/roles/{roleId}/permissions` | Affecter des permissions |
| – | POST | `/api/administration/roles/{roleId}/clone` | Cloner un rôle |
| – | GET/PATCH/DELETE | `/api/administration/roles[/{roleId}]` | Lister / modifier / supprimer |
| 5 | POST | `/api/administration/users/{userId}/roles` | Affecter un rôle à un utilisateur |
| – | GET/DELETE | `/api/administration/users/{userId}/roles[/{assignmentId}]` | Lister / retirer |
| – | GET | `/api/administration/governance/{organizations,agencies,business-actors}` | Gouvernance |
| – | GET/PUT | `/api/administration/settings/{general-options,platform-options}` | Paramètres plateforme |
| – | GET | `/api/administration/audit` | Journal d'audit administration |

> Variante « simple » des rôles (hors administration) : `GET/POST/DELETE /api/roles[...]` et `/api/roles/assignments[...]`.

### 2.8 Employés (membres de l'organisation)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | GET | `/api/employees/roles` | Rôles assignables aux employés |
| 2 | POST | `/api/employees/invite` | Inviter un employé |
| – | GET/DELETE | `/api/employees[/{membershipId}]` | Lister / retirer |

---

## 3. Tiers (Third Parties / CRM)

> Modèle générique `third-parties` + déclinaisons spécialisées partageant **le même cycle de vie** : `prospect`, `customer`/`client`, `supplier`, `sales-agent`. Un **prospect** se convertit en client.

### 3.1 Tiers générique
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/third-parties` | Créer un tiers |
| GET | `/api/third-parties` · `/search` · `/{thirdPartyId}` | Lister / rechercher / détail |
| PATCH | `/api/third-parties/{thirdPartyId}` | Modifier |
| PATCH | `/api/third-parties/{thirdPartyId}/qualification` | Qualifier |
| PATCH | `/api/third-parties/{thirdPartyId}/follow-up/{schedule,complete}` | Relance : planifier / clôturer |
| POST | `/api/third-parties/{thirdPartyId}/score/recompute` | Recalculer le score |
| DELETE | `/api/third-parties/{thirdPartyId}` | Supprimer |
| GET/POST/DELETE | `/api/third-parties/{thirdPartyId}/addresses[...]` · `/contacts[...]` | Carnet d'adresses du tiers |
| POST | `/api/third-parties/actors/{actorId}/financial-profile` | Profil financier d'un acteur |

### 3.2 Cycle de vie d'un tiers spécialisé (s'applique à `prospects`, `customers`, `clients`, `suppliers`, `sales-agents`)
Remplacer `{type}` par le segment correspondant. Ordre typique :
| # | Méthode | Endpoint (modèle) | Rôle |
|---|---|---|---|
| 1 | POST | `/api/{type}` | Créer |
| 2 | PATCH | `/api/{type}/{thirdPartyId}/qualification` | Qualifier |
| 3 | POST | `/api/{type}/{thirdPartyId}/bank-accounts` | Ajouter un compte bancaire |
| 4 | PATCH | `/api/{type}/{thirdPartyId}/bank-accounts/{bankAccountId}/set-primary` | Définir le compte principal |
| 5 | PATCH | `/api/{type}/{thirdPartyId}/accounting-account` | Rattacher un compte comptable |
| 6 | PATCH | `/api/{type}/{thirdPartyId}/activate` | Activer |
| – | PATCH | `/api/{type}/{thirdPartyId}/deactivate` | Désactiver |
| – | PATCH | `/api/{type}/{thirdPartyId}/follow-up/{schedule,complete}` | Relances |
| – | POST | `/api/{type}/{thirdPartyId}/resend-credentials` | Renvoyer les identifiants portail |
| – | POST | `/api/{type}/{thirdPartyId}/score/recompute` | Recalculer le score |
| – | GET | `/api/{type}` · `/search` · `/{thirdPartyId}` · `/statistics` | Lister / rechercher / détail / stats |
| – | GET | `/api/{type}/without-accounting-account` · `/without-bank-account` | Vues de complétude |
| – | GET | `/api/{type}/by-accounting-account/{...}` · `/by-bank-account/{...}` | Recherche par compte |
| – | DELETE | `/api/{type}/{thirdPartyId}` · `.../bank-accounts/{bankAccountId}` | Supprimer |

**Spécifique prospect** :
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/prospects/{thirdPartyId}/convert` | **Convertir un prospect en client** |
| GET | `/api/prospects/statistics/conversions` | Statistiques de conversion |

**Spécifique customer** (lien avec un employé/membre) :
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST/DELETE | `/api/customers/{id}/link-employee[/{memberId}]` | Lier / délier un employé |
| GET | `/api/customers/by-member/{memberId}` | Clients d'un membre |

### 3.3 Actions CRM
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/v1/actions` | Créer une action CRM |
| GET | `/api/v1/actions` | Lister (par tiers ou utilisateur assigné) |
| GET | `/api/v1/actions/{id}` | Détail |
| PATCH | `/api/v1/actions/{id}` | Modifier (statut, date, note…) |
| DELETE | `/api/v1/actions/{id}` | Supprimer |

### 3.4 Documents des tiers & import en masse
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/POST | `/api/v1/tiers/{tierId}/documents` | Lister / uploader un document |
| DELETE | `/api/v1/tiers/{tierId}/documents/{documentId}` | Supprimer |
| GET | `/api/v1/tiers/import/template` | Télécharger le modèle CSV |
| POST | `/api/v1/tiers/import` | Importer des tiers (CSV/XLSX) |

### 3.5 Portail tiers (self-service du tiers connecté)
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET | `/api/v1/portal/me` | Mon profil tiers |
| PATCH | `/api/v1/portal/me` | Mettre à jour mon profil |
| GET | `/api/v1/portal/dashboard` | Tableau de bord |
| GET | `/api/v1/portal/bank-accounts` | Mes comptes bancaires |
| POST | `/api/v1/portal/change-password` | Changer mon mot de passe |

### 3.6 Acteurs, contacts & adresses (référentiel transverse)
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/actors` · `/api/actors/onboarding` | Créer / onboarder un acteur |
| GET/PUT | `/api/actors/me` | Mon acteur |
| POST | `/api/actors/me/reactivate` | Réactiver |
| GET/POST/DELETE | `/api/actors/{actorId}/addresses[...]` · `/contacts[...]` | Carnet d'adresses acteur |
| GET/POST/DELETE | `/api/contacts[/{contactId}]` | Contacts |
| GET/POST/DELETE | `/api/addresses[/{addressId}]` | Adresses |

---

## 4. Catalogue Produits

| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | GET/POST | `/api/product-categories` | Catégories |
| 1b | GET/POST | `/api/product-categories/{categoryId}/translations` | Traductions de catégorie |
| 2 | POST | `/api/products` | Créer un produit |
| – | GET | `/api/products` · `/search` · `/{productId}` | Lister / rechercher / détail |
| – | PATCH/DELETE | `/api/products/{productId}` | Modifier / supprimer |
| 3 | PUT | `/api/products/{productId}/spec` · GET | Spécification produit |
| 4 | GET/POST | `/api/products/{productId}/variants` | Variantes |
| 5 | GET/POST | `/api/variants/{variantId}/attributes` | Attributs de variante |
| 6 | GET/POST | `/api/products/{productId}/prices` · `/prices/effective` | Prix produit / prix effectif |
| – | GET/POST | `/api/variants/{variantId}/prices` · `/prices/effective` | Prix variante |
| – | GET/POST | `/api/products/{productId}/batches` | Lots |
| – | GET/POST | `/api/media-assets` | Médias produits |

---

## 5. Ventes (Sales)

| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/sales/orders` | Créer une commande |
| 2 | POST | `/api/sales/orders/{orderId}/confirm` | Confirmer |
| – | POST | `/api/sales/orders/{orderId}/cancel` | Annuler |
| – | GET | `/api/sales/orders` · `/{orderId}` | Lister / détail |
| – | PATCH/DELETE | `/api/sales/orders/{orderId}` | Modifier / supprimer |
| 3 | POST | `/api/accounting/invoices/from-orders/{orderId}` | Générer la facture depuis la commande (→ §9) |

---

## 6. Facturation (documents commerciaux — legacy)

> Famille de documents : `bon-commande`, `bons-achat`, `bons-livraison`, `factures-proforma`, `facture-fournisseurs`, `v1/facturation/bon-receptions`, `v1/facturation/note-credits`. Chaque document suit le **même schéma d'actions**.

### 6.1 Schéma d'actions par document (modèle `{doc}`)
| Méthode | Endpoint (modèle) | Rôle |
|---|---|---|
| POST | `/api/{doc}` | Créer |
| GET | `/api/{doc}` · `/{id}` | Lister / détail |
| PUT/DELETE | `/api/{doc}/{id}` | Modifier / supprimer |
| POST | `/api/{doc}/{id}/payments/cashier` | Encaisser via caisse |
| POST | `/api/{doc}/{id}/payments/bank` | Encaisser via banque |
| POST | `/api/{doc}/{id}/sync/accounting-invoice` | Synchroniser vers la compta |
| POST | `/api/{doc}/{id}/sync/cashier-bill` | Synchroniser vers la caisse |

Spécifiques :
- `POST /api/bons-livraison/{id}/effectuer` — exécuter la livraison.
- `GET /api/bons-livraison/client/{idClient}`, `GET /api/factures-proforma/client/{idClient}` — par client.

### 6.2 Paiements (legacy)
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/paiement` | Créer un paiement |
| GET | `/api/paiement` · `/{id}` · `/client/{clientId}` · `/facture/{factureId}` | Consultations |
| PUT/DELETE | `/api/paiement/{id}` | Modifier / supprimer |

---

## 7. Inventaire & Entrepôts

### 7.1 Entrepôts
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/warehouses` | Créer un entrepôt |
| GET/PATCH/DELETE | `/api/warehouses[/{warehouseId}]` | Lister / modifier / supprimer |

### 7.2 Mouvements de stock (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/inventory/movements` | Créer un mouvement |
| 2 | POST | `/api/inventory/movements/{movementId}/validate` | Valider |
| – | GET | `/api/inventory/movements` · `/{movementId}` · `/balance` | Lister / détail / soldes |

### 7.3 Sessions d'inventaire / transferts / transformations
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/POST | `/api/inventories` ou `/api/inventory/sessions` | Sessions d'inventaire |
| POST | `/api/inventories/{inventoryId}/validate` | Valider la session |
| GET/POST | `/api/inventory/transfers` | Transferts inter-entrepôts |
| POST | `/api/inventory/transfers/{transferId}/complete` | Finaliser un transfert |
| GET/POST | `/api/inventory/transformations` | Transformations produit |
| POST | `/api/inventory/transformations/{transformationId}/validate` | Valider |

### 7.4 Campagnes d'inventaire généralisé (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/organizations/{organizationId}/generalized-inventory-campaigns` | Créer une campagne |
| 2 | POST | `.../{campaignId}/submit` | Soumettre |
| 3 | POST | `.../{campaignId}/approve` | Approuver |
| 4 | POST | `.../{campaignId}/start` | Démarrer |
| – | GET | `/api/organizations/{organizationId}/generalized-inventory-campaigns` | Lister |

---

## 8. Ressources & Actifs

### 8.1 Ressources (ordre de vie)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/resources` | Créer une ressource |
| 2 | POST | `/api/resources/{resourceId}/assignments` | Affecter |
| – | POST | `/api/resources/{resourceId}/unassign` | Désaffecter |
| 3 | POST | `/api/resources/{resourceId}/reservations` | Réserver |
| – | POST | `/api/resources/{resourceId}/reservations/{reservationId}/release` | Libérer |
| 4 | POST | `/api/resources/{resourceId}/maintenance` | Maintenance |
| – | POST | `/api/resources/{resourceId}/location-observations` · `/network-observations` | Observations terrain |
| – | POST | `/api/resources/{resourceId}/dispose` | Mise au rebut |
| – | GET | `/api/resources` · `/search` · `/{resourceId}` (+ `/assignments`, `/reservations`, `/maintenance`, `/location-observations`, `/network-observations`) | Consultations |
| – | GET/POST/DELETE | `/api/resources/{resourceId}/addresses[...]` · `/contacts[...]` | Carnet d'adresses ressource |

### 8.2 Vues étendues des ressources
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/POST | `/api/organizations/{organizationId}/resources[...]` · `.../agencies/{agencyId}/resources[...]` · `/api/warehouses/{warehouseId}/resources[...]` | Ressources par périmètre (+ `/search`) |
| GET | `/api/{actors,agencies,organizations,physical-spaces}/{id}/resources/{assignments,reservations}` | Affectations/réservations par cible |

### 8.3 Gestion d'actifs avancée
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/PUT | `/api/resources/{resourceId}/asset-profile` | Profil d'actif |
| POST | `/api/resources/{resourceId}/retire` | Retirer l'actif |
| GET | `/api/organizations/{organizationId}/advanced-assets` · `/overview` | Vue des actifs avancés |
| GET | `/api/organizations/{organizationId}/asset-portfolio` · `.../agencies/{agencyId}/...` · `/api/warehouses/{warehouseId}/asset-portfolio` | Portefeuille d'actifs |

### 8.4 Espaces physiques
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/POST | `/api/organizations/{organizationId}/agencies/{agencyId}/physical-spaces` | Espaces physiques |
| GET | `.../physical-spaces/tree` | Arborescence |

---

## 9. Comptabilité (Accounting)

> **Important — alias d'URL** : beaucoup d'endpoints existent sous **3 préfixes équivalents** :
> `/api/accounting/...` (legacy FR), `/api/accounting-service/...` (mirror), et la version « moderne ». Utilisez de préférence **`/api/accounting-service/...`**. Les tableaux ci-dessous donnent le chemin canonique.

### 9.1 Mise en place (ordre, à faire une fois)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/accounting-service/plan-comptable/admin/init-ohada` (ou `/plan-accounts/init-ohada`) | Initialiser le plan comptable OHADA |
| 2 | POST | `/api/accounting-service/journals` | Créer les journaux |
| 3 | POST | `/api/accounting-service/fiscal-years` (ou `/exercices`) | Créer l'exercice |
| 4 | POST | `/api/accounting-service/periods` (ou `/periodes`) | Créer les périodes |
| 5 | POST | `/api/accounting-service/currencies` · `/exchange-rates` | Devises & taux de change |
| 6 | POST | `/api/accounting-service/taxes` | Taxes |
| 7 | POST/PUT | `/api/accounting-service/settings` | Paramètres comptables |
| – | POST | `/api/accounting-service/comptes` (ou `/accounts`) · `/accounts/generate` | Comptes |

### 9.2 Saisie quotidienne
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/accounting-service/draft-entries` (ou `/brouillards`) | Créer un brouillon d'écriture |
| POST | `/api/accounting-service/draft-entries/{draftEntryId}/post` · `/brouillards/{id}/validate` · `/reject` | Comptabiliser / valider / rejeter |
| POST | `/api/accounting-service/brouillards/upload` | Importer des brouillons |
| POST | `/api/accounting-service/entries` (ou `/ecritures`) · `/entries/generate` | Créer / générer une écriture |
| POST | `/api/accounting-service/entries/{entryId}/validate` | Valider l'écriture |
| PUT | `/api/accounting-service/entries/{entryId}` · `/cancel` · `/deactivate` | Modifier / annuler / désactiver |
| GET | `/api/accounting-service/entries` · `/{entryId}` · `/search` · `/non-validated` | Consultations |
| POST | `/api/accounting-service/operations` · `/letterings` · `/pointings` | Opérations, lettrage, pointage |
| POST | `/api/accounting-service/invoice-accounting` · `/invoice-uploads` | Comptabilisation de factures |

### 9.3 Postings spécialisés
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/accounting-service/cash-register-postings` | Écritures de caisse |
| POST | `/api/accounting-service/bank-statement-postings` | Écritures de relevé bancaire |
| POST | `/api/accounting-service/stock-movement-postings` | Écritures de mouvement de stock |
| POST | `/api/accounting-service/bank-reconciliations` | Rapprochements bancaires |

### 9.4 Factures comptables
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/accounting/invoices` · `/invoices/from-orders/{orderId}` | Créer / depuis commande |
| POST | `/api/accounting/invoices/{invoiceId}/validate` · `/post` | Valider / comptabiliser |
| POST | `/api/accounting/invoices/purchase` · `/sale` · `/upload` | Achat / vente / upload |
| GET/PATCH/DELETE | `/api/accounting/invoices[/{invoiceId}]` | Consultations / modif / suppr |

### 9.5 Clôtures & exercices
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/accounting-service/periods/{periodId}/close` | Clôturer une période |
| POST | `/api/accounting-service/fiscal-years/{fiscalYearId}/close` | Clôturer un exercice |
| POST | `/api/accounting-service/closing-runs` · `/{runId}/complete` | Cycles de clôture |
| GET | `/api/accounting-service/workflows/closing/preview` | Prévisualiser la clôture |
| POST | `/api/comptable/cloture/mensuelle/{periodeId}` · `/annuler/{periodeId}` | Clôture mensuelle / annulation |

### 9.6 Immobilisations
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/accounting-service/fixed-assets` (ou `/immobilisations`) | Créer une immobilisation |
| POST | `.../fixed-assets/{fixedAssetId}/depreciate` · `/immobilisations/{id}/generate-schedule` | Amortir / plan d'amortissement |
| POST | `/api/accounting/immobilisations/post-depreciation` | Comptabiliser les amortissements |

### 9.7 Déclarations fiscales
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/accounting-service/tax-declarations` · `/generate` | Créer / générer |
| POST | `.../tax-declarations/{declarationId}/submit` | Soumettre |
| GET | `.../tax-declarations` · `/search` · `/type/{type}` | Consultations |

### 9.8 Rapports financiers (`/api/accounting-service/rapport/...`)
| Endpoint (GET) | Rôle |
|---|---|
| `/rapport/balance` (+ `/pdf`, `/export/pdf`) | Balance |
| `/rapport/bilan` (+ pdf) | Bilan |
| `/rapport/compte-resultat` (+ pdf) | Compte de résultat |
| `/rapport/grand-livre` (+ pdf) | Grand livre |
| `/rapport/flux-tresorerie` (+ pdf) | Flux de trésorerie |
| `/rapport/resume-executif` (+ pdf) | Résumé exécutif |

### 9.9 Lecture & pilotage
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET | `/api/accounting/open-items/receivables` · `/payables` | Créances / dettes ouvertes |
| GET | `/api/accounting-service/dashboard` | Tableau de bord comptable |
| GET | `/api/accounting-service/reference-data/organizations/my` · `/reporting` | Données de référence |
| GET | `/api/accounting-service/audit` (+ `/search`, `/entry/{id}`, `/user/{id}`, `/organization/{id}`, `/period/{id}`, `/action/{action}`) | Audit comptable |
| GET/POST | `/api/accounting-service/attachments` · `/attachments/upload` · `/attachments/download/{fileName}` | Pièces jointes |
| GET | `/api/accounting-service/notifications` · POST `/{id}/acknowledge` | Notifications comptables |
| POST | `/api/comptable/sync/elasticsearch` · GET `/sync/status` | Synchronisation moteur de recherche |

---

## 10. Trésorerie & Banque

> Préfixes **`/api/treasury/...`** (moderne) et **`/api/banking/...`** (legacy, équivalent).

### 10.1 Comptes bancaires & relevés (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/treasury/bank-accounts` | Créer un compte bancaire |
| 2 | POST | `/api/treasury/statements` · `/statements/import` | Saisir / importer un relevé |
| 3 | POST | `/api/treasury/transactions` | Saisir une transaction |
| 4 | GET | `/api/treasury/bank-accounts/{bankAccountId}/transactions` | Lister les transactions |
| 5 | POST | `/api/treasury/reconciliations/auto/{bankAccountId}` | Rapprochement automatique |
| – | POST | `/api/treasury/reconciliations/manual` | Rapprochement manuel |
| – | POST | `.../bank-accounts/reconciliations` · `/{reconciliationId}/close` | Rapprochements (clôture) |

### 10.2 Chèques & règlements
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/treasury/bank-accounts/checks` · `/{checkPaymentId}/clear` | Chèques / encaissement |
| POST | `/api/banking/checks/{checkPaymentId}/deposit` | Dépôt de chèque (legacy) |
| POST | `/api/treasury/bank-accounts/invoice-settlements` | Règlement de factures |

### 10.3 Référentiel bancaire (legacy)
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/POST/PUT/DELETE | `/api/banks[...]` · `/banks/code/{code}` | Banques |
| GET/POST/PUT/DELETE | `/api/transaction-types[...]` · `/category/{category}` | Types de transaction |
| GET/POST | `/api/statement-lines[...]` (+ `/statement/{statementId}`, `/matched`, `/unmatched`, `/{id}/ignore`, `/reset`, `/batch`) | Lignes de relevé |
| GET | `/api/audit-logs[...]` (+ `/today`, `/count`, `/actions`, `/modules`, `/entity/{id}`) | Journaux d'audit |

---

## 11. Caisse (Cashier)

### 11.1 Mise en place (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/cashiers` | Créer un caissier |
| 2 | POST | `/api/cash-registers` | Créer une caisse |
| 3 | POST | `/api/cash-registers/{registerId}/assign` | Affecter un caissier à une caisse |
| 4 | GET | `/api/config/denominations` | Dénominations monétaires |

### 11.2 Session de caisse (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/sessions` | Ouvrir une session |
| 2 | POST | `/api/sessions/{sessionId}/lock` · DELETE `/lock` | Verrouiller / déverrouiller |
| 3 | POST | `/api/sessions/{sessionId}/close` | Clôturer la session |
| – | GET | `/api/sessions` · `/api/cashier/sessions` | Lister |

### 11.3 Facturation & encaissement caisse
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/bills` | Créer une note/facture caisse |
| POST | `/api/bills/pay` | Encaisser |
| POST | `/api/bills/import/accounting-invoices/{invoiceId}` | Importer une facture comptable |
| POST | `/api/bills/{billId}/sync-linked-service` | Synchroniser avec le service lié |
| GET | `/api/bills` · `/api/cashier/bills[/{id}]` | Consultations |

### 11.4 Mouvements, comptes & rapprochements
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/accounts/withdraw` · `/transfer` · `/transfer-p2p` | Opérations sur comptes |
| POST | `/api/movements/transfer` · `/movements/{movementId}/account` | Mouvements |
| POST | `/api/cashier/fund-requests` | Demande d'approvisionnement |
| POST | `/api/reconciliations/{reconciliationId}/justify` · `/review` | Justifier / réviser un écart |
| GET | `/api/cashier/movements` · `/accounts` · `/reconciliations` | Consultations |

### 11.5 Rapports & supervision
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/reports/x/{sessionId}` (GET) · `/reports/z/{sessionId}` | Rapports X / Z |
| POST | `/api/reports/register/{registerId}` | Rapport par caisse |
| GET | `/api/reports/session/{sessionId}` · `/transactions` · `/audit` | Rapports |
| GET | `/api/dashboard/stats` · `/dashboard/stat` | Tableaux de bord |
| GET | `/api/transactions` · `/transactions/recent` · `/audit` · `/notifications` | Suivi |
| GET | `/api/cashiers/self-profile` (PUT) · `/with-profile` · `/available` | Profils caissiers |

---

## 12. YowPainter (galerie d'art numérique)

### 12.1 Artiste & œuvres (ordre)
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/yowpainter/artists` | Créer un profil artiste |
| – | GET/PATCH | `/api/yowpainter/artists/{artistProfileId}` · `/by-slug/{slug}` | Détail / modifier |
| 2 | POST | `/api/yowpainter/artworks` | Créer une œuvre |
| 3 | POST | `/api/yowpainter/artworks/{artworkId}/media` | Ajouter des médias |
| 4 | POST | `/api/yowpainter/artworks/{artworkId}/publish` | Publier |
| – | POST | `/api/yowpainter/artworks/{artworkId}/likes` · `/comments` | Likes / commentaires |
| 5 | POST | `/api/yowpainter/artworks/{artworkId}/commercialize` | Mettre en vente |
| 6 | POST | `/api/yowpainter/artworks/{artworkId}/sell` | Vendre |
| 7 | POST | `/api/yowpainter/artworks/{artworkId}/sale/confirm` | Confirmer la vente |
| 8 | POST | `/api/yowpainter/artworks/{artworkId}/invoice` · `/invoice/post` | Facturer / comptabiliser |
| – | GET | `/api/yowpainter/artworks[/{artworkId}]` (+ `/comments`, `/likes`, `/media`, `/invoice-link`, `/product-link`, `/sale-link`) | Consultations |

### 12.2 Événements de galerie
| # | Méthode | Endpoint | Rôle |
|---|---|---|---|
| 1 | POST | `/api/yowpainter/events` | Créer un événement |
| 2 | POST | `/api/yowpainter/events/{eventId}/reservations` | Réserver |
| 3 | POST | `/api/yowpainter/events/tickets/validate` | Valider un billet |
| – | GET | `/api/yowpainter/events[/{eventId}]` · `/{eventId}/reservations` | Consultations |

> Note : le paiement mobile (`collect`/`checkTransactionStatus`) est branché côté serveur ; en profil `test-memory` il est simulé (stub no-op).

---

## 13. Documents & Gouvernance opérationnelle

### 13.1 Hub documentaire
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/document-hub/links` | Lier un document à une cible |
| GET | `/api/document-hub/organizations/{organizationId}` · `/overview` · `/targets/{targetType}/{targetId}` | Consultations |

### 13.2 Gouvernance documentaire
| Méthode | Endpoint | Rôle |
|---|---|---|
| PUT | `/api/document-governance/organizations/{organizationId}/policies/{targetType}/{documentCategory}` (+ variante agence) | Définir une politique |
| POST | `/api/document-governance/documents/{documentLinkId}/reviews` | Revue d'un document |
| GET | `/api/document-governance/organizations/{organizationId}/overview` · `/targets/{targetType}/{targetId}` | Consultations |

### 13.3 Excellence opérationnelle & gouvernance de site
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET | `/api/administration/operational-excellence/organizations/{organizationId}/{pilotage,compliance,timeline}` | Pilotage / conformité |
| POST | `.../operational-excellence/resources/{resourceId}/commission` · `/retire` | Mise en service / retrait |
| POST | `.../operational-excellence/organizations/{organizationId}/agencies/{agencyId}/commission-site` | Mise en service d'un site |
| POST | `.../operational-excellence/organizations/{organizationId}/inventory-campaigns/prepare` | Préparer une campagne |
| POST | `.../operational-excellence/documents/{documentLinkId}/approve` | Approuver un document |
| GET/PUT | `/api/settings/organizations/{organizationId}/operational-policy` (+ agence) | Politique opérationnelle |
| GET/POST/PUT | `/api/organizations/{organizationId}/agencies/{agencyId}/operational-{responsibilities,site-profile,site-readiness}` | Profil & responsabilités de site |
| GET | `/api/organizations/{organizationId}/[agencies/{agencyId}/]{generalized-inventory,operational-site}` · `/service-workspaces/{workspaceCode}` | Espaces de travail opérationnels |

### 13.4 Points d'intérêt (POI)
| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/POST | `/api/organizations/points-of-interest[...]` | POI (moderne) |
| GET/POST/DELETE | `/api/pois[...]` · `/pois/link` | POI (legacy) + liaisons |

---

## 14. Paramètres & Référentiels

| Méthode | Endpoint | Rôle |
|---|---|---|
| GET/POST | `/api/settings/document-sequences` | Séquences de numérotation des documents |
| GET/PUT | `/api/general-options` (alias `/api/generalOptions`) | Options générales |
| GET/PUT | `/api/general-options/api/settings/global` · `/agency/{agencyId}` | Paramètres globaux / par agence |
| GET/POST | `/api/business-domains` | Domaines métier |

---

## 15. Observabilité, Audit & Système

| Méthode | Endpoint | Rôle |
|---|---|---|
| GET | `/api/observability/runtime` | État runtime |
| GET | `/api/observability/outbox/events` · `/outbox/summary` | Outbox (event sourcing) |
| GET | `/api/observability/projections` · `/projections/summary` | Projections |
| GET | `/api/system-audits/me` · `/organization` · `/organization/search` · `/integrity-check` | Audit système & contrôle d'intégrité |

### 15.1 Blockchain / ancrage (intégrité)
| Méthode | Endpoint | Rôle |
|---|---|---|
| POST | `/api/v1/blockchain/anchors` | Ancrer une preuve |
| POST | `/api/v1/blockchain/transactions` · `/transactions/signing-payload` | Transactions / payload à signer |
| POST | `/api/v1/blockchain/crypto/sign` · `/mine` | Signer / miner |
| GET | `/api/v1/blockchain/{blocks,transactions,wallets,validate}` | Consultations |
| POST | `/api/v1/blockchain/wallets` | Créer un wallet |

### 15.2 Endpoints de debug (non destinés à la production)
`/api/debug/redis/test`, `/api/debug/redis/clear/{key}`, `/api/debug/kafka/test`, `/api/debug/sync/test`, `/api/debug/organization/info`.

---

## Annexe — Récapitulatif des « familles » d'URL équivalentes

| Famille | Préfixes équivalents | Conseil |
|---|---|---|
| Comptabilité | `/api/accounting/*`, `/api/accounting-service/*`, `/api/comptable/*` | Préférer `/api/accounting-service/*` |
| Trésorerie | `/api/treasury/*`, `/api/banking/*` | Préférer `/api/treasury/*` |
| Caisse | `/api/cashier/*`, racine `/api/*` (bills, sessions, reports…) | Préférer `/api/cashier/*` quand disponible |
| Options générales | `/api/general-options/*`, `/api/generalOptions/*` | Identiques (camelCase legacy) |

---

## Annexe — Pièges & points de confusion (checklist front-end)

| # | Piège | Ce qu'il faut savoir |
|---|---|---|
| 1 | **401 sur `sign-up`/`login`** | Il manque `X-Client-Id` + `X-Api-Key`. Tout `/api/auth/*` exige l'app cliente (voir Point d'entrée). |
| 2 | **`accountType` rejeté** | Valeurs acceptées : **`PROSPECT`** ou **`BUSINESS`** (pas `INDIVIDUAL`). `BUSINESS` → fournir `businessType`. |
| 3 | **Captcha / champs `"string"` de Swagger** | Le captcha est **optionnel** : il n'est validé que si `captchaVerificationToken` est **non vide**. L'exemple Swagger remplit tout avec `"string"` → `400 Invalid captcha verification token`. **Vide les champs optionnels** (captcha, `signUpSelectionToken`, `contextId`, `socialProvider`, `externalSubject`, `onboardingData`). |
| 4 | **Création d'organisation : ne pas envoyer `tenantId`** | Laisse `tenantId` **absent** → le serveur le génère (unicité garantie). Pour rejoindre une org existante : fournir `signUpSelectionToken`+`contextId`. |
| 5 | **`tenantId` dans le body métier** | Ne jamais le faire : il est lu du token. Mettre `tenantId` dans le body de `POST /api/organizations` est **ignoré**. |
| 6 | **`tenantId` vs `organizationId`** | Le tenant est le conteneur ; une organisation vit dedans (id distinct). Un tenant peut avoir plusieurs organisations. |
| 7 | **Login renvoie plusieurs contextes** | Si l'utilisateur appartient à plusieurs organisations, `login` ne donne pas de token direct → faire `discover-contexts` puis `select-context`. |
| 8 | **Endpoints comptables en double/triple** | `/api/accounting/*`, `/api/accounting-service/*`, `/api/comptable/*` sont des alias. Utiliser **`/api/accounting-service/*`**. |
| 9 | **Trésorerie en double** | `/api/treasury/*` (moderne) = `/api/banking/*` (legacy). Préférer `treasury`. |
| 10 | **Caisse à la racine** | Beaucoup d'endpoints caisse sont sous `/api/*` (ex. `/api/bills`, `/api/sessions`) **et** sous `/api/cashier/*`. Préférer `cashier`. |
| 11 | **`general-options` vs `generalOptions`** | Mêmes endpoints, l'un camelCase (legacy). Choisir une seule forme. |
| 12 | **Familles `{type}` de tiers** | `prospects`/`customers`/`clients`/`suppliers`/`sales-agents` partagent **exactement** le même contrat (voir §3.2). |
| 13 | **Familles `{doc}` de facturation** | `bon-commande`, `bons-achat`, `bons-livraison`, `factures-proforma`, `facture-fournisseurs`, etc. partagent le même contrat (voir §6.1). |
| 14 | **Modules nécessitant une souscription** | Certains endpoints métier exigent que l'organisation ait **souscrit le service** correspondant (voir §2.6) + la **permission** (voir §2.7). Sinon `403`. |
| 15 | **Pagination/recherche** | Listes : `?page=&size=&sort=`. Recherche : suffixe `/search`. Stats : suffixe `/statistics`. |
| 16 | **Endpoints `/api/debug/*`** | Outils internes ; ne pas les consommer depuis le front en production. |

> **Convention de permission** : la plupart des endpoints d'écriture sont protégés par une permission métier (ex. `organizations:write`). Le front doit gérer les `403` (permission/souscription manquante) distinctement des `401` (non authentifié).

---

## Annexe — Comment exécuter un appel de bout en bout (testé)

### Cas « nouveau venu qui crée son organisation »
1. **Authorize** dans Swagger : `X-Client-Id=test-client`, `X-Api-Key=test-key`.
2. `POST /api/auth/sign-up` **sans `tenantId`** (généré par le serveur) + `accountType:"BUSINESS"`, `businessType:"RETAIL"` → récupérer `accessToken`.
3. **Authorize** → coller l'`accessToken` dans **BearerAuth**.
4. `POST /api/organizations` (le `tenantId` est pris du token) → l'organisation est créée.
5. Enchaîner sur les agences, tiers, produits, etc.

### Cas « utilisateur existant »
1. **Authorize** : `X-Client-Id` + `X-Api-Key`.
2. `POST /api/auth/login` `{ principal, password }`.
3. Si plusieurs organisations : `POST /api/auth/discover-contexts` puis `POST /api/auth/select-context`.
4. **Authorize** → coller l'`accessToken` dans **BearerAuth**.
5. Appeler n'importe quel endpoint métier.

> 💡 Astuce front : encapsule les en-têtes `X-Client-Id`/`X-Api-Key` dans un client HTTP dédié « auth », et l'`Authorization: Bearer` dans un client « métier » avec rafraîchissement automatique via `POST /api/auth/refresh`.
