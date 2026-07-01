import { decodeAuthJwtPayload } from "@/lib/stores/auth.store";

const MANAGE_MEMBER_PERMISSIONS = [
    "organizations:write",
    "organizations:employees:update",
    "tenant:admin",
    "iam:admin",
    "system:admin",
];

const INVITE_MEMBER_PERMISSIONS = [
    "organizations:write",
    "tenant:admin",
    "iam:admin",
    "system:admin",
];

function jwtPermissions(): string[] {
    const payload = decodeAuthJwtPayload();
    const raw = payload?.permissions;
    if (!Array.isArray(raw)) return [];
    return raw.map((p) => String(p).replace(/#.*$/, "").trim().toLowerCase()).filter(Boolean);
}

export function hasJwtPermission(...codes: string[]): boolean {
    const granted = new Set(jwtPermissions());
    return codes.some((code) => granted.has(code.toLowerCase()));
}

export function canInviteOrganizationMembers(): boolean {
    return INVITE_MEMBER_PERMISSIONS.some((p) => hasJwtPermission(p));
}

export function canManageOrganizationMembers(): boolean {
    return MANAGE_MEMBER_PERMISSIONS.some((p) => hasJwtPermission(p));
}
