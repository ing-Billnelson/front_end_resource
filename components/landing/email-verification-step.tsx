"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, CheckCircle2, Loader2, Mail, RefreshCw } from "lucide-react";
import {
    confirmEmailVerification,
    loginAfterEmailVerification,
    resendEmailVerification,
    resolveTenantForPrincipal,
    discoverLoginContexts,
    type LoginOrgOption,
} from "@/lib/api";

interface EmailVerificationStepProps {
    email: string;
    password: string;
    onVerified: (organizationId?: string | null) => void;
    onBack: () => void;
    onOrgSelectionRequired: (
        selectionToken: string,
        options: LoginOrgOption[],
        email: string,
    ) => void;
}

export function EmailVerificationStep({
    email,
    password,
    onVerified,
    onBack,
    onOrgSelectionRequired,
}: EmailVerificationStepProps) {
    const [token, setToken] = useState("");
    const [tenantId, setTenantId] = useState<string | undefined>();
    const [devPreview, setDevPreview] = useState(false);
    const [resendLoading, setResendLoading] = useState(true);
    const [confirmLoading, setConfirmLoading] = useState(false);
    const [resendMessage, setResendMessage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const issueVerificationEmail = async (resolvedTenantId?: string) => {
        setResendLoading(true);
        setError(null);
        try {
            const issue = await resendEmailVerification(email, resolvedTenantId);
            if (issue.deliveryMode === "PREVIEW_ONLY" && issue.challengeTokenPreview) {
                setToken(issue.challengeTokenPreview);
                setDevPreview(true);
                setResendMessage(
                    "Mode développement : le code de vérification a été prérempli ci-dessous.",
                );
            } else {
                setResendMessage(
                    "Un email de vérification a été envoyé. Consultez votre boîte de réception.",
                );
            }
        } catch (e: any) {
            setResendMessage(
                "Un email a peut-être déjà été envoyé lors de l'inscription. Saisissez le code reçu par email.",
            );
        } finally {
            setResendLoading(false);
        }
    };

    useEffect(() => {
        let cancelled = false;
        (async () => {
            const resolved = await resolveTenantForPrincipal(email, password);
            if (cancelled) return;
            setTenantId(resolved);
            await issueVerificationEmail(resolved);
        })();
        return () => { cancelled = true; };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [email, password]);

    const handleResend = async () => {
        let resolved = tenantId;
        if (!resolved) {
            resolved = await resolveTenantForPrincipal(email, password);
            setTenantId(resolved);
        }
        await issueVerificationEmail(resolved);
    };

    const handleConfirm = async () => {
        if (!token.trim()) {
            setError("Saisissez le code ou collez le lien reçu par email.");
            return;
        }
        setConfirmLoading(true);
        setError(null);
        try {
            await confirmEmailVerification(token.trim());
            try {
                await loginAfterEmailVerification(email, password);
                onVerified(undefined);
            } catch (e: any) {
                if (e.message === "ORG_SELECTION_REQUIRED") {
                    const discovered = await discoverLoginContexts({ email, password });
                    onOrgSelectionRequired(discovered.selectionToken, discovered.options, email);
                    return;
                }
                throw e;
            }
        } catch (e: any) {
            setError(e.message || "Vérification impossible. Réessayez ou demandez un nouveau code.");
        } finally {
            setConfirmLoading(false);
        }
    };

    return (
        <div className="space-y-4">
            <div className="flex items-start gap-2 rounded-lg border border-blue-200 bg-blue-50 px-3 py-2.5">
                <Mail className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
                <div>
                    <p className="text-sm font-semibold text-blue-900">Vérifiez votre email</p>
                    <p className="text-xs text-blue-800 mt-0.5">
                        Un message a été envoyé à <span className="font-medium">{email}</span>.
                        Saisissez le code reçu pour activer votre compte.
                    </p>
                </div>
            </div>

            {resendMessage && !error && (
                <div className="flex items-start gap-2 rounded-lg border border-green-200 bg-green-50 px-3 py-2.5 text-sm text-green-800">
                    <CheckCircle2 className="h-4 w-4 flex-shrink-0 mt-0.5" />
                    <span>{resendMessage}</span>
                </div>
            )}

            {error && (
                <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-700">
                    <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                    <span>{error}</span>
                </div>
            )}

            <div className="space-y-1">
                <Label htmlFor="verification-token">
                    Code de vérification {devPreview && "(dev)"}
                </Label>
                <Input
                    id="verification-token"
                    placeholder="Collez le token ou le code reçu par email"
                    value={token}
                    onChange={(e) => setToken(e.target.value)}
                    disabled={confirmLoading || resendLoading}
                    className="font-mono text-sm"
                />
            </div>

            <Button
                type="button"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold"
                disabled={confirmLoading || resendLoading}
                onClick={handleConfirm}
            >
                {confirmLoading ? (
                    <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Vérification…</>
                ) : (
                    "Confirmer et continuer"
                )}
            </Button>

            <div className="flex items-center justify-between gap-2">
                <button
                    type="button"
                    onClick={onBack}
                    className="text-xs text-gray-500 hover:text-gray-800"
                >
                    Retour
                </button>
                <button
                    type="button"
                    onClick={handleResend}
                    disabled={resendLoading}
                    className="text-xs text-blue-600 hover:underline font-medium flex items-center gap-1"
                >
                    {resendLoading ? (
                        <Loader2 className="h-3 w-3 animate-spin" />
                    ) : (
                        <RefreshCw className="h-3 w-3" />
                    )}
                    Renvoyer l&apos;email
                </button>
            </div>
        </div>
    );
}
