"use client"

import { useState, useEffect, Suspense } from "react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Building2, Lock, Loader2, AlertCircle, CheckCircle2, ArrowLeft, Eye, EyeOff } from "lucide-react"
import { AuthService } from "@/lib/services/AuthService"

function ResetPasswordForm() {
    const searchParams = useSearchParams()
    const token = searchParams.get('token') || ''

    const [newPassword, setNewPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showNew, setShowNew] = useState(false)
    const [showConfirm, setShowConfirm] = useState(false)
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState(false)

    useEffect(() => {
        if (!token) setError('Lien de réinitialisation manquant ou invalide.')
    }, [token])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError(null)
        if (newPassword !== confirmPassword) { setError('Les mots de passe ne correspondent pas.'); return }
        if (newPassword.length < 6) { setError('Le mot de passe doit contenir au moins 6 caractères.'); return }
        setIsLoading(true)
        try {
            await AuthService.resetPassword(token, newPassword)
            setSuccess(true)
        } catch (err: any) {
            setError(err?.message || 'Lien invalide, expiré ou déjà utilisé.')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/20 p-8">
            {success ? (
                <div className="text-center space-y-4">
                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                        <CheckCircle2 className="h-8 w-8 text-green-600" />
                    </div>
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">Mot de passe mis à jour !</h2>
                        <p className="text-sm text-gray-500 mt-2">
                            Votre mot de passe a été réinitialisé avec succès.
                            Vous pouvez maintenant vous connecter.
                        </p>
                    </div>
                    <Link
                        href="/"
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:underline"
                    >
                        <ArrowLeft className="h-3.5 w-3.5" /> Se connecter
                    </Link>
                </div>
            ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <Label className="text-sm font-medium text-gray-700">Nouveau mot de passe</Label>
                        <div className="relative mt-1.5">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                type={showNew ? 'text' : 'password'}
                                placeholder="Minimum 6 caractères"
                                value={newPassword}
                                onChange={e => setNewPassword(e.target.value)}
                                required
                                minLength={6}
                                className="pl-9 pr-10 h-11"
                                autoComplete="new-password"
                                disabled={!token}
                            />
                            <button type="button" tabIndex={-1}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                onClick={() => setShowNew(v => !v)}>
                                {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                    </div>
                    <div>
                        <Label className="text-sm font-medium text-gray-700">Confirmer le mot de passe</Label>
                        <div className="relative mt-1.5">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                            <Input
                                type={showConfirm ? 'text' : 'password'}
                                placeholder="Répéter le mot de passe"
                                value={confirmPassword}
                                onChange={e => setConfirmPassword(e.target.value)}
                                required
                                className="pl-9 pr-10 h-11"
                                autoComplete="new-password"
                                disabled={!token}
                            />
                            <button type="button" tabIndex={-1}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                onClick={() => setShowConfirm(v => !v)}>
                                {showConfirm ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                    </div>

                    {error && (
                        <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2.5">
                            <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                            <p className="text-xs text-red-700">{error}</p>
                        </div>
                    )}

                    <Button
                        type="submit"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white h-11 font-medium"
                        disabled={isLoading || !token}
                    >
                        {isLoading
                            ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Mise à jour…</>
                            : <><Lock className="h-4 w-4 mr-2" />Réinitialiser le mot de passe</>
                        }
                    </Button>

                    <div className="text-center">
                        <Link href="/forgot-password"
                            className="text-sm text-gray-500 hover:text-gray-700 inline-flex items-center gap-1.5">
                            <ArrowLeft className="h-3.5 w-3.5" /> Demander un nouveau lien
                        </Link>
                    </div>
                </form>
            )}
        </div>
    )
}

export default function ResetPasswordPage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 mb-4 shadow-lg shadow-blue-900/50">
                        <Building2 className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">Nouveau mot de passe</h1>
                    <p className="text-sm text-slate-400 mt-1">
                        Choisissez un mot de passe sécurisé pour votre compte
                    </p>
                </div>
                <Suspense fallback={<div className="bg-white rounded-2xl p-8 text-center"><Loader2 className="h-6 w-6 animate-spin text-gray-400 mx-auto" /></div>}>
                    <ResetPasswordForm />
                </Suspense>
            </div>
        </div>
    )
}
