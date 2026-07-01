"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, LogIn, Building2, AlertCircle } from "lucide-react"
import { PortalService } from "@/lib/services/PortalService"
import { PORTAL_ROUTE_BY_BACKEND_TYPE } from "@/lib/portal/config"
import { persistPortalSession } from "@/lib/portal/session"
import Link from "next/link"

export default function PortalLoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)
        try {
            const auth = await PortalService.login(email, password)

            // Derive tier info — handle both API formats
            const tierId = auth.tierProfile?.id || auth.tierId || ''
            const name = auth.tierProfile?.name
                || auth.name
                || [auth.user?.firstName, auth.user?.lastName].filter(Boolean).join(' ')
                || ''

            // Determine tier type from roles array, then fallback to legacy tierType field
            const roles: string[] = auth.user?.roles ?? []
            const tierRole = roles.find(r => r.startsWith('ROLE_TIER_'))
            const tierTypeCode = tierRole
                ? tierRole.replace('ROLE_TIER_', '').toLowerCase()
                : (auth.tierType?.toLowerCase() ?? '')

            persistPortalSession({
                token: auth.token,
                tierId,
                tierType: tierTypeCode,
                tenantId: auth.tenantId ?? null,
                organizationId: auth.organizationId ?? null,
                name,
            })

            router.push(PORTAL_ROUTE_BY_BACKEND_TYPE[tierTypeCode] || '/portal')
        } catch (err: any) {
            setError(err?.message || 'Email ou mot de passe invalide.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">

                {/* Logo */}
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 mb-4 shadow-lg shadow-blue-900/50">
                        <Building2 className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">Espace Tiers</h1>
                    <p className="text-sm text-slate-400 mt-1">
                        Accédez à votre espace personnel sécurisé
                    </p>
                </div>

                {/* Card */}
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/20 p-8">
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
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 text-sm font-medium"
                            disabled={isLoading}
                        >
                            {isLoading
                                ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Connexion en cours…</>
                                : <><LogIn className="h-4 w-4 mr-2" />Se connecter</>
                            }
                        </Button>
                    </form>

                    <div className="mt-6 pt-5 border-t border-gray-100 space-y-3 text-center">
                        <Link href="/forgot-password" className="block text-sm text-blue-600 hover:underline font-medium">
                            Mot de passe oublié ?
                        </Link>
                        <p className="text-xs text-gray-400">
                            Vos identifiants vous ont été transmis par votre partenaire commercial.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
