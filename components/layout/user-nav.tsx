"use client";

import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuGroup,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, User, Settings, KeyRound } from "lucide-react";
import { useAuthStore } from "@/lib/stores/auth.store";
import { AuthService } from "@/lib/services/AuthService";
import Link from "next/link";

export function UserNav() {
    const router = useRouter();
    const { user, token, logout } = useAuthStore();

    const displayName = user
        ? [user.firstName, user.lastName].filter(Boolean).join(' ') || user.email
        : 'Utilisateur';
    const initials = user
        ? [(user.firstName ?? '').charAt(0), (user.lastName ?? '').charAt(0)]
            .filter(Boolean).join('').toUpperCase() || user.email.charAt(0).toUpperCase()
        : 'U';

    const handleLogout = async () => {
        await AuthService.logout(token ?? undefined);
        logout();
        router.push('/');
    };

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                    <Avatar className="h-9 w-9">
                        {user?.photoUri && <AvatarImage src={user.photoUri} alt={displayName} />}
                        <AvatarFallback className="bg-[#1a73e8] text-white font-semibold text-sm">
                            {initials}
                        </AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-60" align="end" forceMount>
                <DropdownMenuLabel className="font-normal pb-2">
                    <div className="flex items-start gap-3">
                        <div className="flex-shrink-0">
                            {user?.photoUri ? (
                                <img src={user.photoUri} alt={displayName}
                                    className="w-10 h-10 rounded-full object-cover" />
                            ) : (
                                <div className="w-10 h-10 rounded-full bg-[#1a73e8] flex items-center justify-center">
                                    <span className="text-white text-sm font-semibold">{initials}</span>
                                </div>
                            )}
                        </div>
                        <div className="flex flex-col space-y-0.5 min-w-0">
                            <p className="text-sm font-semibold leading-none text-[#202124] truncate">{displayName}</p>
                            <p className="text-xs leading-none text-[#5f6368] mt-1 truncate">{user?.email}</p>
                            {user?.roles?.[0] && (
                                <span className="inline-block mt-1.5 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#e8f0fe] text-[#1a73e8]">
                                    {user.roles[0].replace(/^ROLE_/, "").replace(/_/g, " ")}
                                </span>
                            )}
                        </div>
                    </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                    <DropdownMenuItem asChild>
                        <Link href="/settings/business-actor" className="cursor-pointer">
                            <User className="mr-2 h-4 w-4" /> Mon profil
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/settings" className="cursor-pointer">
                            <Settings className="mr-2 h-4 w-4" /> Paramètres
                        </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                        <Link href="/forgot-password" className="cursor-pointer">
                            <KeyRound className="mr-2 h-4 w-4" /> Changer le mot de passe
                        </Link>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                    className="text-red-600 cursor-pointer focus:text-red-600 focus:bg-red-50"
                    onClick={handleLogout}
                >
                    <LogOut className="mr-2 h-4 w-4" /> Se déconnecter
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}
