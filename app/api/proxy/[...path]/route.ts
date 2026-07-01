/**
 * BFF Catch-all Proxy Route
 *
 * Routes all frontend API calls through the Next.js server to the KSM backend.
 * This keeps backend credentials (X-Client-Id, X-Api-Key) server-side only.
 *
 * URL mapping:
 *   Browser:  /api/proxy/auth/sign-up   →   KSM:  http://localhost:8080/api/auth/sign-up
 *   Browser:  /api/proxy/customers      →   KSM:  http://localhost:8080/api/customers
 */
import { NextRequest } from 'next/server';
import { proxyToBackend } from '@/lib/bff/backend-client';

// Disable Next.js body parsing — we stream the raw body to the backend
export const runtime = 'nodejs';

// Allow large bodies (file uploads, CSV imports)
export const maxDuration = 120; // seconds

type RouteContext = { params: Promise<{ path: string[] }> };

async function handleProxy(request: NextRequest, context: RouteContext): Promise<Response> {
  const { path } = await context.params;
  const backendPath = path.join('/');
  return proxyToBackend(request, backendPath);
}

export async function GET(request: NextRequest, context: RouteContext) {
  return handleProxy(request, context);
}

export async function POST(request: NextRequest, context: RouteContext) {
  return handleProxy(request, context);
}

export async function PUT(request: NextRequest, context: RouteContext) {
  return handleProxy(request, context);
}

export async function PATCH(request: NextRequest, context: RouteContext) {
  return handleProxy(request, context);
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  return handleProxy(request, context);
}

export async function HEAD(request: NextRequest, context: RouteContext) {
  return handleProxy(request, context);
}

export async function OPTIONS(request: NextRequest, context: RouteContext) {
  return handleProxy(request, context);
}
