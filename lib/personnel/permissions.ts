import type { Permission } from "@/lib/models/Permission";

export function permissionCode(value: unknown): string {
    if (typeof value === "string") return value.trim();
    if (value && typeof value === "object") {
        const p = value as Permission & { code?: string };
        return (p.code ?? p.id ?? p.authority ?? "").trim();
    }
    return "";
}

export function rolePermissionCodes(permissions: unknown[] | undefined): string[] {
    return (permissions ?? []).map(permissionCode).filter(Boolean);
}

export function normalizePermissionCatalog(entries: unknown[]): Permission[] {
    return (entries ?? []).map((raw) => {
        const p = raw as Permission & { code?: string; module?: string; name?: string };
        const code = permissionCode(p);
        const [resource = "AUTRE", action = ""] = code.includes(":")
            ? code.split(":", 2)
            : [p.module ?? p.resource ?? "AUTRE", p.action ?? code];
        return {
            id: code,
            authority: code,
            resource,
            action: action.toUpperCase(),
            description: p.description ?? p.name ?? code,
        };
    });
}
