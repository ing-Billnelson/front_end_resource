# BFF (Backend For Frontend) — Next.js API Routes Facade

## Objectif

Introduire une couche **BFF** (Backend For Frontend) en utilisant les **API Route Handlers** de Next.js (`app/api/...`). Le frontend React ne communiquera plus directement avec le backend KSM Kernel Layer (`localhost:8080`). Toutes les requêtes transiteront par le BFF Next.js, qui relaye les appels vers le backend Java.

```mermaid
sequenceDiagram
    participant Browser as 🖥 Browser (React)
    participant BFF as ⚡ Next.js BFF (/api/...)
    participant KSM as ☕ KSM Kernel Layer (:8080)

    Browser->>BFF: fetch('/api/proxy/auth/sign-up', { body })
    Note over BFF: Inject X-Client-Id,<br/>X-Api-Key (server-only secrets)
    BFF->>KSM: POST http://localhost:8080/api/auth/sign-up
    KSM-->>BFF: { success, data, message }
    BFF-->>Browser: { success, data, message }
```

## Avantages

| Avantage | Détail |
|----------|--------|
| **Sécurité** | `X-Client-Id` et `X-Api-Key` ne sont plus exposés au browser (`NEXT_PUBLIC_` → variables serveur-only) |
| **Découplage** | Le frontend est isolé de l'URL/structure du backend — on peut changer le backend sans toucher les composants |
| **Centralisation** | Gestion unifiée des erreurs, logging, headers, retry, etc. dans la couche BFF |
| **Évolutivité** | Possibilité future d'ajouter du caching (Redis), rate-limiting, agrégation de réponses, etc. |

## User Review Required

> [!IMPORTANT]
> Les variables d'environnement `NEXT_PUBLIC_AUTH_CLIENT_ID` et `NEXT_PUBLIC_AUTH_CLIENT_KEY` seront remplacées par `KSM_CLIENT_ID` et `KSM_CLIENT_KEY` (sans préfixe `NEXT_PUBLIC_`). Elles ne seront plus accessibles côté client — c'est le but de la BFF.

> [!WARNING]
> L'ensemble des fichiers de `lib/services/*.ts`, `lib/api.ts`, et `lib/core/OpenAPI.ts` actuels pointent vers le backend directement. Ils seront migrés pour pointer vers le BFF (`/api/proxy/...`). Si vous avez des appels `fetch` personnalisés dans des composants, ils devront aussi être migrés.

## Architecture proposée

### Stratégie : Catch-all Proxy Route

Plutôt que de créer une route handler par endpoint backend (70+ contrôleurs, 1000+ opérations), on utilise un **catch-all proxy** :

```
app/api/proxy/[...path]/route.ts    →  Relaye  GET/POST/PUT/PATCH/DELETE  vers  KSM_BACKEND_URL/api/{...path}
```

Le BFF ajoute automatiquement :
- `X-Client-Id` / `X-Api-Key` (secrets serveur)
- `X-Tenant-Id` / `X-Organization-Id` (transmis depuis le browser via le cookie ou headers)
- `Authorization: Bearer <jwt>` (transmis tel quel depuis le browser)

### Routes spécialisées (optionnel, Phase 2)

Pour les flux qui nécessitent un traitement spécifique (agrégation, validation, transformation) :

```
app/api/auth/sign-up/route.ts       →  Logique métier enrichie (ex: auto-select-context après sign-up)
app/api/auth/login/route.ts         →  Discover + select-context en un seul appel
```

---

## Proposed Changes

### 1. Environment Variables

#### [MODIFY] [.env.local](file:///home/bala/RT-ComOps/.env.local)

Migrer les secrets du préfixe `NEXT_PUBLIC_` vers des variables **server-only** :

```diff
-NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
-NEXT_PUBLIC_AUTH_CLIENT_ID=dev-platform-backend
-NEXT_PUBLIC_AUTH_CLIENT_KEY=dev-api-key
+# Server-only: KSM Kernel Layer backend (used by BFF proxy, never exposed to browser)
+KSM_BACKEND_URL=http://localhost:8080
+KSM_CLIENT_ID=dev-platform-backend
+KSM_CLIENT_KEY=dev-api-key
+
+# Public: BFF base URL (frontend uses this to call the Next.js proxy)
+NEXT_PUBLIC_API_BASE_URL=
```

`NEXT_PUBLIC_API_BASE_URL` sera vide ou absent → le frontend appellera simplement `/api/proxy/...` (même origin).

#### [MODIFY] [.env.local.example](file:///home/bala/RT-ComOps/.env.local.example)

Même changements avec commentaires explicatifs.

---

### 2. BFF Proxy — Core Infrastructure

#### [NEW] `lib/bff/backend-client.ts`

Client HTTP centralisé côté serveur pour appeler le backend KSM :

```typescript
// Runs ONLY on the server (Next.js API routes)
// Encapsulates all KSM backend communication

export const KSM_BACKEND_URL = process.env.KSM_BACKEND_URL || 'http://localhost:8080';
export const KSM_CLIENT_ID = process.env.KSM_CLIENT_ID || 'dev-platform-backend';
export const KSM_CLIENT_KEY = process.env.KSM_CLIENT_KEY || 'dev-api-key';

export async function proxyToBackend(request: Request, backendPath: string): Promise<Response>
```

- Copie le body, méthode et headers pertinents de la requête entrante
- Injecte `X-Client-Id`, `X-Api-Key`
- Forward `Authorization`, `X-Tenant-Id`, `X-Organization-Id`
- Retourne la réponse du backend telle quelle (stream)

#### [NEW] `app/api/proxy/[...path]/route.ts`

Catch-all route handler qui supporte **tous les verbes HTTP** :

```typescript
export async function GET(request: Request, { params }: { params: { path: string[] } }) { return proxyToBackend(request, params.path.join('/')); }
export async function POST(request: Request, ...) { ... }
export async function PUT(request: Request, ...) { ... }
export async function PATCH(request: Request, ...) { ... }
export async function DELETE(request: Request, ...) { ... }
```

---

### 3. Frontend Client Refactoring

#### [MODIFY] [OpenAPI.ts](file:///home/bala/RT-ComOps/lib/core/OpenAPI.ts)

```diff
 export const OpenAPI: OpenAPIConfig = {
-    BASE: process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8080',
+    BASE: '/api/proxy',
     ...
     HEADERS: async (_options) => {
         const headers: Headers = {
-            'X-Client-Id': process.env.NEXT_PUBLIC_AUTH_CLIENT_ID || 'dev-platform-backend',
-            'X-Api-Key': process.env.NEXT_PUBLIC_AUTH_CLIENT_KEY || 'dev-api-key',
         };
+        // X-Client-Id / X-Api-Key are now injected server-side by the BFF proxy
         const { tenantId, organizationId } = useAuthStore.getState();
         if (tenantId) headers['X-Tenant-Id'] = tenantId;
         if (organizationId) headers['X-Organization-Id'] = organizationId;
         return headers;
     },
```

#### [MODIFY] [api.ts](file:///home/bala/RT-ComOps/lib/api.ts)

```diff
-export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") || "http://localhost:8080";
-export const API_PREFIX = `${API_BASE_URL}/api`;
+// All API calls go through the Next.js BFF proxy (same origin)
+export const API_BASE_URL = '';
+export const API_PREFIX = '/api/proxy';
 
-export const AUTH_CLIENT_ID = process.env.NEXT_PUBLIC_AUTH_CLIENT_ID || "test-client";
-export const AUTH_CLIENT_KEY = process.env.NEXT_PUBLIC_AUTH_CLIENT_KEY || "test-key";
+// Client credentials are injected server-side by the BFF proxy — not needed client-side
+export const AUTH_CLIENT_ID = '';
+export const AUTH_CLIENT_KEY = '';

-export const clientAuthHeaders = (): Record<string, string> => ({
-    "X-Client-Id": AUTH_CLIENT_ID,
-    "X-Api-Key": AUTH_CLIENT_KEY,
-});
+export const clientAuthHeaders = (): Record<string, string> => ({});
```

#### [MODIFY] [AuthService.ts](file:///home/bala/RT-ComOps/lib/services/AuthService.ts)

Migrer les appels directs vers le BFF proxy :

```diff
-const _API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, '') || 'http://localhost:8080';
-const _API_PREFIX = `${_API_BASE}/api`;
+const _API_PREFIX = '/api/proxy';

-const _clientHeaders = (): Record<string, string> => ({
-    'X-Client-Id': process.env.NEXT_PUBLIC_AUTH_CLIENT_ID || 'test-client',
-    'X-Api-Key': process.env.NEXT_PUBLIC_AUTH_CLIENT_KEY || 'test-key',
-});
+const _clientHeaders = (): Record<string, string> => ({});
```

---

### 4. Next.js Config

#### [MODIFY] [next.config.ts](file:///home/bala/RT-ComOps/next.config.ts)

Ajouter une configuration pour les variables d'environnement serveur et les timeouts proxy :

```typescript
const nextConfig: NextConfig = {
  turbopack: { root: __dirname },
  // Disable body size limit for file uploads going through the proxy
  experimental: {
    serverActions: {
      bodySizeLimit: '10mb',
    },
  },
};
```

---

### 5. Files Summary

| Action | File | Rôle |
|--------|------|------|
| `[NEW]` | `lib/bff/backend-client.ts` | Client HTTP server-only vers KSM |
| `[NEW]` | `app/api/proxy/[...path]/route.ts` | Catch-all proxy route handler |
| `[MODIFY]` | `.env.local` | Migrer secrets vers variables server-only |
| `[MODIFY]` | `.env.local.example` | Mettre à jour le template |
| `[MODIFY]` | `lib/core/OpenAPI.ts` | BASE → `/api/proxy`, retirer client headers |
| `[MODIFY]` | `lib/api.ts` | API_PREFIX → `/api/proxy`, retirer client headers |
| `[MODIFY]` | `lib/services/AuthService.ts` | Pointer vers `/api/proxy`, retirer client headers |
| `[MODIFY]` | `next.config.ts` | Body size limit pour uploads |

## Open Questions

> [!IMPORTANT]
> **Timeout proxy** : le backend KSM peut prendre du temps sur certaines opérations (imports CSV, rapports PDF). Souhaitez-vous un timeout configurable (ex: 30s par défaut, 120s pour les imports) ?

> [!IMPORTANT]
> **Gestion des uploads/fichiers** : certains endpoints acceptent du `multipart/form-data` (upload documents, logos). Le proxy catch-all devra gérer le streaming du body sans buffer — est-ce que vous avez des endpoints d'upload actifs actuellement ?

## Verification Plan

### Automated Tests
1. `npm run build` — vérifier que le build passe (pas de référence à `NEXT_PUBLIC_AUTH_CLIENT_ID` dans le code client)
2. `npm run dev` — tester manuellement :
   - Sign-up → requête passe par `/api/proxy/auth/sign-up` → le BFF ajoute `X-Client-Id`/`X-Api-Key` et forward
   - Login → même vérification
   - Requêtes métier (tiers, produits) → passent par le proxy
3. Vérifier dans les DevTools du browser que les headers `X-Client-Id` / `X-Api-Key` **n'apparaissent plus** dans les requêtes sortantes du navigateur

### Manual Verification
- Parcours complet : inscription → onboarding → org → tiers → produits
- Vérifier l'onglet Network : toutes les requêtes pointent vers `/api/proxy/...` (même origin, pas de CORS)
- Vérifier que le backend reçoit bien les headers `X-Client-Id` et `X-Api-Key`
