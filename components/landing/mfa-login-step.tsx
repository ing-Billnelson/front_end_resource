"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2, Loader2, Shield } from "lucide-react";
import { confirmLoginMfa, type MfaChallenge } from "@/lib/auth/auth-flow";

interface MfaLoginStepProps {
    challenge: MfaChallenge;
    email: string;
    onSuccess: () => void;
    onBack: () => void;
}

export function MfaLoginStep({ challenge, email, onSuccess, onBack }: MfaLoginStepProps) {
    const [code, setCode] = useState(challenge.codePreview ?? "");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleConfirm = async () => {
        if (!code.trim()) {
            setError("Saisissez le code de vérification.");
            return;
        }
        setLoading(true);
        setError(null);
        try {
            await confirmLoginMfa(challenge.mfaToken, code.trim(), email);
            onSuccess();
        } catch (e: any) {
            setError(e?.message || "Code MFA invalide.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2.5">
                <Shield className="h-5 w-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                    <p className="text-sm font-semibold text-amber-900">Vérification supplémentaire</p>
                    <p className="text-xs text-amber-800 mt-0.5">
                        Un code a été envoyé via {challenge.channel ?? "EMAIL"} pour <span className="font-medium">{email}</span>.
                    </p>
                </div>
            </div>

            {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-700">
                    <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                    <span>{error}</span>
                </div>
            )}

            <div className="space-y-1">
                <Label htmlFor="mfa-code">Code MFA</Label>
                <Input
                    id="mfa-code"
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    placeholder="Code à 6 chiffres"
                    disabled={loading}
                    className="font-mono"
                />
            </div>

            <Button
                type="button"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                disabled={loading}
                onClick={handleConfirm}
            >
                {loading ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Vérification…</>
                ) : (
                    <><CheckCircle2 className="h-4 w-4 mr-2" /> Valider et se connecter</>
                )}
            </Button>

            <button type="button" onClick={onBack} className="text-xs text-gray-500 hover:text-gray-800">
                Retour
            </button>
        </div>
    );
}
