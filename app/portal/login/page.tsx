"use client"

import { useState, useEffect, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, LogIn, AlertCircle } from "lucide-react"
import { PortalService } from "@/lib/services/PortalService"
import { PORTAL_ROUTE_BY_BACKEND_TYPE } from "@/lib/portal/config"
import { persistPortalSession } from "@/lib/portal/session"
import Link from "next/link"
import { AuthedImage } from "@/components/ui/authed-image"
import { proxyAssetUrl } from "@/lib/api-config"

function PortalLoginForm() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const orgId = searchParams.get("org") ?? searchParams.get("organizationId") ?? ""
    const tenantId = searchParams.get("tenant") ?? searchParams.get("tenantId") ?? ""

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [orgBranding, setOrgBranding] = useState<{ name?: string; logoUrl?: string } | null>(null)
    const [brandingLoading, setBrandingLoading] = useState(!!orgId && !!tenantId)

    useEffect(() => {
        if (!orgId || !tenantId) {
            setBrandingLoading(false)
            return
        }
        PortalService.getPublicOrgBranding(tenantId, orgId)
            .then(setOrgBranding)
            .catch(() => setOrgBranding(null))
            .finally(() => setBrandingLoading(false))
    }, [orgId, tenantId])

    const orgName = orgBranding?.name || 'Espace Tiers'
    const orgLogo = orgBranding?.logoUrl ? proxyAssetUrl(orgBranding.logoUrl) : undefined
    const orgInitials = orgName.split(' ').map(w => w[0]).join('').toUpperCase().slice(0, 2) || 'ET'

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)
        try {
            const auth = await PortalService.login(email, password, {
                organizationId: orgId || undefined,
                tenantId: tenantId || undefined,
            })

            const tierId = auth.tierProfile?.id || auth.tierId || ''
            const name = auth.tierProfile?.name
                || auth.name
                || [auth.user?.firstName, auth.user?.lastName].filter(Boolean).join(' ')
                || ''

            const roles: string[] = auth.user?.roles ?? []
            const tierRole = roles.find(r => r.startsWith('ROLE_TIER_'))
            const tierTypeCode = tierRole
                ? tierRole.replace('ROLE_TIER_', '').toLowerCase()
                : (auth.tierType?.toLowerCase() ?? '')

            persistPortalSession({
                token: auth.token,
                tierId,
                tierType: tierTypeCode,
                tenantId: auth.tenantId ?? tenantId ?? null,
                organizationId: auth.organizationId ?? orgId ?? null,
                name,
            })

            router.push(PORTAL_ROUTE_BY_BACKEND_TYPE[tierTypeCode] || '/portal/client')
        } catch (err: any) {
            setError(err?.message || 'Email ou mot de passe invalide.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-[#f6f8fc] flex items-center justify-center p-4 sm:p-8" style={{ fontFamily: "'Roboto', sans-serif" }}>
            <div className="w-full max-w-md">

                {/* En-tête organisation */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center mb-5">
                        {brandingLoading ? (
                            <div className="w-28 h-28 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center">
                                <Loader2 className="h-8 w-8 text-blue-400 animate-spin" />
                            </div>
                        ) : (
                            <div className="w-28 h-28 rounded-2xl bg-white border border-gray-100 shadow-md overflow-hidden flex items-center justify-center p-3">
                                {orgLogo ? (
                                    <AuthedImage
                                        src={orgLogo}
                                        alt={orgName}
                                        className="max-h-full max-w-full object-contain"
                                        fallback={
                                            <div className="flex h-full w-full items-center justify-center bg-[#1a73e8] rounded-xl">
                                                <span className="text-white text-2xl font-bold">{orgInitials}</span>
                                            </div>
                                        }
                                    />
                                ) : (
                                    <div className="flex h-full w-full items-center justify-center bg-[#1a73e8] rounded-xl">
                                        <span className="text-white text-2xl font-bold">{orgInitials}</span>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                    <h1 className="text-2xl font-bold text-gray-900">{orgName}</h1>
                    <p className="text-sm text-gray-500 mt-1.5">
                        Connectez-vous à votre espace personnel
                    </p>
                </div>

                {/* Carte connexion */}
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
                    <form onSubmit={handleLogin} className="space-y-5">
                        <div>
                            <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                                Adresse email
                            </Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="votre@email.com"
                                value={email}
                                onChange={e => setEmail(e.target.value)}
                                required
                                className="mt-1.5 h-11"
                                autoComplete="email"
                            />
                        </div>
                        <div>
                            <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                                Mot de passe
                            </Label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={password}
                                onChange={e => setPassword(e.target.value)}
                                required
                                className="mt-1.5 h-11"
                                autoComplete="current-password"
                            />
                        </div>

                        {error && (
                            <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2.5">
                                <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                                <p className="text-xs text-red-700">{error}</p>
                            </div>
                        )}

                        <Button
                            type="submit"
                            className="w-full bg-[#1a73e8] hover:bg-[#1557b0] text-white h-11 text-sm font-medium"
                            disabled={isLoading}
                        >
                            {isLoading
                                ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Connexion en cours…</>
                                : <><LogIn className="h-4 w-4 mr-2" />Se connecter</>
                            }
                        </Button>
                    </form>

                    <div className="mt-6 pt-5 border-t border-gray-100 space-y-3 text-center">
                        <Link href="/forgot-password" className="block text-sm text-[#1a73e8] hover:underline font-medium">
                            Mot de passe oublié ?
                        </Link>
                        <p className="text-xs text-gray-400 leading-relaxed">
                            Vos identifiants vous ont été transmis par e-mail lors de la création de votre compte.
                            Vous pouvez mettre à jour votre photo et vos coordonnées dans votre profil.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default function PortalLoginPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen bg-[#f6f8fc] flex items-center justify-center">
                <Loader2 className="h-8 w-8 text-blue-400 animate-spin" />
            </div>
        }>
            <PortalLoginForm />
        </Suspense>
    )
}
