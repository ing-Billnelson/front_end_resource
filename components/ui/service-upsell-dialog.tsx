"use client";

import { useState } from 'react';
import {
    Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Sparkles, CheckCircle2, AlertCircle, ExternalLink } from 'lucide-react';
import { subscribeOrganizationService } from '@/lib/api';
import { useAuthStore } from '@/lib/stores/auth.store';
import { PLATFORM_SERVICES, type PlatformService } from '@/lib/subscription-error';
import { toast } from 'sonner';

interface ServiceUpsellDialogProps {
    open: boolean;
    onClose: () => void;
    service: PlatformService | null;
    /** Called after successful subscription so the caller can retry the action */
    onSubscribed?: () => void;
}

export function ServiceUpsellDialog({ open, onClose, service, onSubscribed }: ServiceUpsellDialogProps) {
    const { organizationId } = useAuthStore();
    const [loading, setLoading] = useState(false);
    const [done, setDone] = useState(false);

    const handleSubscribe = async () => {
        if (!organizationId) {
            toast.error("Aucune organisation active.");
            return;
        }
        const code = service?.code ?? 'CRM';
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
            toast.error(e?.message ?? "Erreur lors de la souscription.");
        } finally {
            setLoading(false);
        }
    };

    const displayService = service ?? PLATFORM_SERVICES['CRM'];

    return (
        <Dialog open={open} onOpenChange={(v) => { if (!v && !loading) onClose(); }}>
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

                {done ? (
                    <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg p-3 text-sm text-green-700">
                        <CheckCircle2 className="h-4 w-4" />
                        Service activé ! Réessayez votre action.
                    </div>
                ) : null}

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
        CRM:        ['Créer et gérer clients, fournisseurs et prospects', 'Suivre les interactions et le cycle de vente', 'Exporter vos contacts en CSV'],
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

// ── Hook utilitaire pour gérer les erreurs d'abonnement dans n'importe quel composant ──

import { useCallback } from 'react';
import { parseSubscriptionError, type PlatformService as PS } from '@/lib/subscription-error';

export function useServiceUpsell() {
    const [upsellService, setUpsellService] = useState<PS | null>(null);
    const [upsellOpen, setUpsellOpen] = useState(false);
    const [pendingAction, setPendingAction] = useState<(() => void) | null>(null);

    /**
     * Enveloppe un appel API.
     * Si l'erreur est un manque d'abonnement, ouvre automatiquement le dialog d'upsell.
     * Si l'abonnement réussit, relance l'action originale.
     */
    const withSubscriptionGuard = useCallback(
        async <T,>(action: () => Promise<T>): Promise<T | undefined> => {
            try {
                return await action();
            } catch (e: any) {
                const { isSubscriptionError, service } = parseSubscriptionError(e);
                if (isSubscriptionError) {
                    setUpsellService(service);
                    setUpsellOpen(true);
                    setPendingAction(() => () => withSubscriptionGuard(action));
                    return undefined;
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
