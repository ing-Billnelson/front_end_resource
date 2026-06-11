"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Building2, ChevronDown, Check, Plus, Loader2 } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuthStore } from "@/lib/stores/auth.store";
import { OrganizationsService } from "@/lib/services/OrganizationsService";

export function OrgSwitcher() {
    const router = useRouter();
    const { organizationId, user } = useAuthStore();
    const [orgs, setOrgs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        OrganizationsService.getMyOrganizations()
            .then(setOrgs)
            .catch(() => setOrgs([]))
            .finally(() => setLoading(false));
    }, []);

    const activeOrg = orgs.find(o => o.id === organizationId) ?? orgs[0] ?? null;
    const orgInitials = activeOrg?.name
        ? activeOrg.name.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2)
        : "?";

    const handleSwitch = (org: any) => {
        if (org.id === organizationId) return;
        useAuthStore.getState().setOrganizationId(org.id);
        // Update orgLogoUri in user object
        const state = useAuthStore.getState();
        if (state.user && state.token) {
            state.setAuth(state.token, { ...state.user, orgLogoUri: org.logoUri ?? undefined }, state.tenantId ?? undefined);
        }
        router.refresh();
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <button className="flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-[#f1f3f4] transition-colors group min-w-0 max-w-[220px]">
                    {/* Logo / initials */}
                    <div className="flex-shrink-0">
                        {activeOrg?.logoUri ? (
                            <img src={activeOrg.logoUri} alt={activeOrg.name}
                                className="w-7 h-7 rounded-lg object-contain border border-[#dadce0] bg-white p-0.5" />
                        ) : (
                            <div className="w-7 h-7 rounded-lg bg-[#1a73e8] flex items-center justify-center">
                                <span className="text-white text-xs font-bold">{orgInitials}</span>
                            </div>
                        )}
                    </div>

                    <div className="flex-1 min-w-0 text-left">
                        {loading ? (
                            <Loader2 className="h-3 w-3 animate-spin text-[#5f6368]" />
                        ) : activeOrg ? (
                            <>
                                <p className="text-xs font-medium text-[#202124] truncate leading-none">{activeOrg.name}</p>
                                {activeOrg.serviceType && (
                                    <p className="text-[10px] text-[#5f6368] truncate leading-none mt-0.5">{activeOrg.serviceType}</p>
                                )}
                            </>
                        ) : (
                            <p className="text-xs text-[#5f6368]">Aucune organisation</p>
                        )}
                    </div>

                    <ChevronDown className="h-3.5 w-3.5 text-[#5f6368] flex-shrink-0 group-hover:text-[#1a73e8] transition-colors" />
                </button>
            </DropdownMenuTrigger>

            <DropdownMenuContent align="start" className="w-64">
                <DropdownMenuLabel className="text-xs text-[#5f6368] font-normal pb-1">
                    Vos organisations
                </DropdownMenuLabel>

                {loading && (
                    <div className="flex items-center justify-center py-4">
                        <Loader2 className="h-4 w-4 animate-spin text-[#1a73e8]" />
                    </div>
                )}

                {!loading && orgs.map((org) => {
                    const isActive = org.id === organizationId;
                    const initials = org.name?.split(" ").map((w: string) => w[0]).join("").toUpperCase().slice(0, 2) ?? "?";
                    return (
                        <DropdownMenuItem
                            key={org.id}
                            onClick={() => handleSwitch(org)}
                            className="flex items-center gap-3 cursor-pointer py-2.5"
                        >
                            {org.logoUri ? (
                                <img src={org.logoUri} alt={org.name}
                                    className="w-8 h-8 rounded-lg object-contain border border-[#dadce0] bg-white p-0.5 flex-shrink-0" />
                            ) : (
                                <div className="w-8 h-8 rounded-lg bg-[#1a73e8] flex items-center justify-center flex-shrink-0">
                                    <span className="text-white text-xs font-bold">{initials}</span>
                                </div>
                            )}
                            <div className="flex-1 min-w-0">
                                <p className={`text-sm truncate ${isActive ? "font-semibold text-[#1a73e8]" : "text-[#202124]"}`}>
                                    {org.name}
                                </p>
                                {org.legalForm && (
                                    <p className="text-xs text-[#5f6368] truncate">{org.legalForm}</p>
                                )}
                            </div>
                            {isActive && <Check className="h-4 w-4 text-[#1a73e8] flex-shrink-0" />}
                        </DropdownMenuItem>
                    );
                })}

                {!loading && orgs.length === 0 && (
                    <div className="px-3 py-2 text-xs text-[#5f6368]">
                        Aucune organisation trouvée
                    </div>
                )}

                <DropdownMenuSeparator />
                <DropdownMenuItem
                    onClick={() => router.push("/onboarding")}
                    className="flex items-center gap-2 cursor-pointer text-[#1a73e8]"
                >
                    <div className="w-8 h-8 rounded-lg border-2 border-dashed border-[#1a73e8] flex items-center justify-center flex-shrink-0">
                        <Plus className="h-4 w-4" />
                    </div>
                    <span className="text-sm font-medium">Créer une organisation</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
