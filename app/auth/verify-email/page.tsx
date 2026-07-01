"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { confirmEmailVerification } from "@/lib/api";

function VerifyEmailContent() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const urlToken = searchParams.get("token") ?? "";

    const [token, setToken] = useState(urlToken);
    const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
        urlToken ? "loading" : "idle",
    );
    const [error, setError] = useState<string | null>(null);

    const runConfirm = async (verificationToken: string) => {
        if (!verificationToken.trim()) {
            setError("Code de vérification manquant.");
            setStatus("error");
            return;
        }
        setStatus("loading");
        setError(null);
        try {
            await confirmEmailVerification(verificationToken.trim());
            setStatus("success");
        } catch (e: any) {
            setError(e.message || "Vérification impossible.");
            setStatus("error");
        }
    };

    useEffect(() => {
        if (urlToken) {
            runConfirm(urlToken);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [urlToken]);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                <div className="text-center mb-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-blue-600 mb-4 shadow-lg shadow-blue-900/50">
                        <Building2 className="h-8 w-8 text-white" />
                    </div>
                    <h1 className="text-2xl font-bold text-white">Vérification email</h1>
                    <p className="text-sm text-slate-400 mt-1">
                        Confirmez votre adresse pour activer votre compte ComOps
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/20 p-8 space-y-4">
                    {status === "loading" && (
                        <div className="flex flex-col items-center gap-3 py-6">
                            <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                            <p className="text-sm text-gray-600">Vérification en cours…</p>
                        </div>
                    )}

                    {status === "success" && (
                        <div className="text-center space-y-4">
                            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                                <CheckCircle2 className="h-8 w-8 text-green-600" />
                            </div>
                            <p className="text-sm text-gray-700">
                                Votre email est confirmé. Vous pouvez maintenant vous connecter.
                            </p>
                            <Button
                                className="w-full bg-blue-600 hover:bg-blue-700"
                                onClick={() => router.push("/")}
                            >
                                Se connecter
                            </Button>
                        </div>
                    )}

                    {(status === "idle" || status === "error") && (
                        <>
                            {error && (
                                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-700">
                                    <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                                    <span>{error}</span>
                                </div>
                            )}
                            <div className="space-y-1">
                                <Label htmlFor="token">Code de vérification</Label>
                                <Input
                                    id="token"
                                    value={token}
                                    onChange={(e) => setToken(e.target.value)}
                                    placeholder="Collez le code reçu par email"
                                    className="font-mono text-sm"
                                />
                            </div>
                            <Button
                                className="w-full bg-blue-600 hover:bg-blue-700"
                                onClick={() => runConfirm(token)}
                            >
                                Confirmer
                            </Button>
                        </>
                    )}

                    <p className="text-center text-xs text-gray-500">
                        <Link href="/" className="text-blue-600 hover:underline">
                            Retour à l&apos;accueil
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}

export default function VerifyEmailPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center">
                    <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
                </div>
            }
        >
            <VerifyEmailContent />
        </Suspense>
    );
}
