"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Building2, Mail, Loader2, AlertCircle, CheckCircle2, ArrowLeft } from "lucide-react"
import { AuthService } from "@/lib/services/AuthService"
import type { PasswordResetContextOption } from "@/lib/auth/auth-flow"

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [sent, setSent] = useState(false)
    const [contexts, setContexts] = useState<PasswordResetContextOption[]>([])
    const [selectionToken, setSelectionToken] = useState<string | null>(null)

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsLoading(true)
        setError(null)
        try {
            const result = await AuthService.forgotPassword(email)
            if (result.contexts && result.contexts.length > 1 && result.selectionToken && !result.issued) {
                setContexts(result.contexts)
                setSelectionToken(result.selectionToken)
                return
            }
            setSent(true)
        } catch (err: any) {
            setError(err?.message || 'Une erreur est survenue. Veuillez réessayer.')
        } finally {
            setIsLoading(false)
        }
    }

    const handleSelectContext = async (contextId: string) => {
        if (!selectionToken) return
        setIsLoading(true)
        setError(null)
        try {
            await AuthService.forgotPassword(email, contextId, selectionToken)
            setSent(true)
        } catch (err: any) {
            setError(err?.message || 'Impossible d\'envoyer l\'email.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 mb-4 shadow-lg shadow-blue-900/50">
                        <Building2 className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">Mot de passe oublié</h1>
                    <p className="text-sm text-slate-400 mt-1">
                        Entrez votre email pour recevoir un lien de réinitialisation
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/20 p-8">
                    {sent ? (
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                                <CheckCircle2 className="h-8 w-8 text-green-600" />
                            </div>
                            <div>
                                <h2 className="text-lg font-semibold text-gray-900">Email envoyé !</h2>
                                <p className="text-sm text-gray-500 mt-2">
                                    Si un compte existe pour <strong>{email}</strong>, vous recevrez
                                    un email avec un lien valable <strong>15 minutes</strong>.
                                </p>
                            </div>
                            <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-blue-600 hover:underline font-medium">
                                <ArrowLeft className="h-3.5 w-3.5" /> Retour à la connexion
                            </Link>
                        </div>
                    ) : contexts.length > 1 && selectionToken ? (
                        <div className="space-y-4">
                            <p className="text-sm text-gray-600">
                                Plusieurs comptes correspondent à cet email. Choisissez celui à réinitialiser.
                            </p>
                            <div className="space-y-2">
                                {contexts.map((ctx) => (
                                    <button
                                        key={ctx.contextId}
                                        type="button"
                                        disabled={isLoading}
                                        onClick={() => handleSelectContext(ctx.contextId)}
                                        className="w-full rounded-lg border border-gray-200 px-4 py-3 text-left hover:border-blue-400 hover:bg-blue-50 transition-colors disabled:opacity-60"
                                    >
                                        <p className="font-medium text-gray-900">{ctx.label}</p>
                                        {ctx.username && ctx.username !== ctx.label && (
                                            <p className="text-xs text-gray-500 mt-0.5">{ctx.username}</p>
                                        )}
                                    </button>
                                ))}
                            </div>
                            {error && (
                                <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2.5">
                                    <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                                    <p className="text-xs text-red-700">{error}</p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                                    Adresse email
                                </Label>
                                <div className="relative mt-1.5">
                                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="votre@email.com"
                                        value={email}
                                        onChange={e => setEmail(e.target.value)}
                                        required
                                        className="pl-9 h-11"
                                        autoComplete="email"
                                        autoFocus
                                    />
                                </div>
                            </div>

                            {error && (
                                <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2.5">
                                    <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                                    <p className="text-xs text-red-700">{error}</p>
                                </div>
                            )}

                            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 font-medium" disabled={isLoading}>
                                {isLoading
                                    ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Envoi en cours…</>
                                    : 'Envoyer le lien de réinitialisation'}
                            </Button>

                            <div className="text-center">
                                <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700">
                                    <ArrowLeft className="h-3.5 w-3.5" /> Retour à la connexion
                                </Link>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}
