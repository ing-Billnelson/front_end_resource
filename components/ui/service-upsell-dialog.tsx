"use client";

import { useState, useCallback } from 'react';
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Sparkles, CheckCircle2 } from 'lucide-react';
import { subscribeOrganizationService } from '@/lib/api';
import { useAuthStore } from '@/lib/stores/auth.store';
import { PLATFORM_SERVICES, parseSubscriptionError, type PlatformService } from '@/lib/subscription-error';
import { toast } from 'sonner';

// Sentinel thrown by withSubscriptionGuard so the caller's try-catch can detect it
// and stop the success flow (avoid closing form / showing "success" toast prematurely).
export class SubscriptionGuardAbortError extends Error {
    constructor() { super('SUBSCRIPTION_GUARD_ABORT'); this.name = 'SubscriptionGuardAbortError'; }
}

interface ServiceUpsellDialogProps {
    open: boolean;
    onClose: () => void;
    service: PlatformService | null;
    onSubscribed?: () => void;
}

export function ServiceUpsellDialog({ open, onClose, service, onSubscribed }: ServiceUpsellDialogProps) {
    const { organizationId } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);
    const [subscribeError, setSubscribeError] = useState<string | null>(null);

    const handleSubscribe = async () => {
        if (!organizationId) {
            toast.error("Aucune organisation active.");
            return;
        }
        const code = service?.code ?? 'COMMERCIAL';
        setSubscribeError(null);
        setLoading(true);
        try {
            await subscribeOrganizationService(organizationId, {
                serviceCode: code,
                requestQuotaLimit: 10000,
                requestQuotaWindowSeconds: 60,
            });
            setDone(true);
            toast.success(`Service ${service?.label ?? code} activé avec succès.`);
            setTimeout(() => {
                setDone(false);
                onClose();
                onSubscribed?.();
            }, 1200);
        } catch (e: any) {
            const msg = e?.body?.message ?? e?.message ?? "Erreur lors de l'activation.";
            setSubscribeError(msg);
            toast.error(msg);
        } finally {
            setLoading(false);
        }
    };

    const displayService = service ?? PLATFORM_SERVICES['COMMERCIAL'];

    return (
        <Dialog open={open} onOpenChange={(v) => { if (!v && !loading) { setSubscribeError(null); onClose(); } }}>
            <DialogContent className="sm:max-w-md">
                <DialogHeader>
                    <div className="flex items-center gap-2 mb-1">
                        <div className="w-8 h-8 rounded-lg bg-amber-100 flex items-center justify-center">
                            <Sparkles className="h-4 w-4 text-amber-600" />
                        </div>
                        <Badge variant="outline" className="text-amber-700 border-amber-300 bg-amber-50">
                            Service requis
                        </Badge>
                    </div>
                    <DialogTitle className="text-lg">
                        Activer le service <span className="text-blue-600">{displayService.label}</span>
                    </DialogTitle>
                    <DialogDescription className="text-sm text-gray-600">
                        Cette action nécessite que votre organisation soit abonnée au service{' '}
                        <strong>{displayService.label}</strong>.
                    </DialogDescription>
                </DialogHeader>

                <div className="bg-gray-50 rounded-lg p-4 space-y-3 my-2">
                    <p className="text-sm font-medium text-gray-700">{displayService.description}</p>
                    <ul className="space-y-1.5">
                        {getServiceBenefits(displayService.code).map((benefit, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                                <CheckCircle2 className="h-3.5 w-3.5 text-green-500 flex-shrink-0" />
                                {benefit}
                            </li>
                        ))}
                    </ul>
                </div>

                {done && (
                    <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-700">
                        <CheckCircle2 className="h-4 w-4" />
                        Service activé ! Votre action va être relancée automatiquement.
                    </div>
                )}

                {subscribeError && !done && (
                    <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-700">
                        {subscribeError}
                    </div>
                )}

                <DialogFooter className="gap-2 sm:gap-2">
                    <Button variant="outline" onClick={onClose} disabled={loading}>
                        Annuler
                    </Button>
                    <Button
                        onClick={handleSubscribe}
                        disabled={loading || done}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                    >
                        {loading ? (
                            <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Activation…</>
                        ) : done ? (
                            <><CheckCircle2 className="h-4 w-4 mr-2" />Activé</>
                        ) : (
                            <><Sparkles className="h-4 w-4 mr-2" />Activer le service</>
                        )}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}

function getServiceBenefits(code: string): string[] {
    const benefits: Record<string, string[]> = {
        COMMERCIAL: ['Créer et gérer clients, fournisseurs et prospects', 'Suivre les interactions et le cycle de vente', 'Exporter vos contacts en CSV'],
        SALES:      ['Créer des devis et commandes', 'Générer des factures conformes OHADA', 'Suivre le journal des ventes'],
        HRM:        ['Gérer vos employés et leurs rôles', 'Suivre les congés et absences', 'Calculer et valider les paies'],
        INVENTORY:  ['Gérer vos entrepôts et stocks', 'Tracer les entrées et sorties', 'Alertes de seuil minimum'],
        ACCOUNTING: ['Comptabilité conforme OHADA', 'Bilan et compte de résultat', 'Rapprochement automatique'],
        TREASURY:   ['Suivi des flux de trésorerie', 'Prévisions de trésorerie', 'Rapprochement bancaire'],
        CASHIER:    ['Point de vente (POS)', 'Encaissements et reçus', 'Clôture de caisse'],
        DOCUMENTS:  ['Archivage sécurisé', 'Partage et signature électronique', 'Recherche full-text'],
    };
    return benefits[code] ?? ['Accédez aux fonctionnalités avancées de la plateforme'];
}

// ── Hook utilitaire ──────────────────────────────────────────────────────────

export function useServiceUpsell() {
    const [upsellService, setUpsellService] = useState<PlatformService | null>(null);
    const [upsellOpen, setUpsellOpen] = useState(false);
    const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

    /**
     * Wraps an API call. If the error is a missing subscription:
     * - Opens the upsell dialog
     * - Throws SubscriptionGuardAbortError so the caller's success-path (form close,
     *   success toast, etc.) is not executed.
     * After subscription, pendingAction re-runs the original action.
     */
    const withSubscriptionGuard = useCallback(
        async <T,>(action: () => Promise<T>): Promise<T> => {
            try {
                return await action();
            } catch (e: any) {
                const { isSubscriptionError, service } = parseSubscriptionError(e);
                if (isSubscriptionError) {
                    setUpsellService(service);
                    setUpsellOpen(true);
                    setPendingAction(() => () => withSubscriptionGuard(action));
                    // Throw a sentinel so the caller's catch can detect this case
                    // and avoid running success logic (closing form, success toast…).
                    throw new SubscriptionGuardAbortError();
                }
                throw e;
            }
        },
        [] // eslint-disable-line react-hooks/exhaustive-deps
    );

    const upsellProps = {
        open: upsellOpen,
        service: upsellService,
        onClose: () => { setUpsellOpen(false); setPendingAction(null); },
        onSubscribed: () => { pendingAction?.(); },
    };

    return { withSubscriptionGuard, upsellProps };
}
