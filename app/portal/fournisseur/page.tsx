"use client"

import { PortalShell, PortalContext } from "@/components/portal/portal-shell"
import { PortalRouteGuard } from "@/components/portal/portal-route-guard"
import { Truck, Package, CreditCard, Award } from "lucide-react"

const PAYMENT_LABELS: Record<string, string> = {
    TRANSFER:     'Virement bancaire',
    CHECK:        'Chèque',
    CASH:         'Espèces',
    MOBILE_MONEY: 'Mobile Money',
}

function FournisseurDashboard({ dashboard }: PortalContext) {
    const ss = dashboard?.supplierStats

    const items = [
        { icon: <CreditCard className="h-5 w-5 text-violet-500" />, label: 'Mode de paiement',  value: ss?.paymentMode ? (PAYMENT_LABELS[ss.paymentMode] || ss.paymentMode) : undefined },
        { icon: <Package className="h-5 w-5 text-violet-500" />,    label: 'Produit principal', value: ss?.mainProductType },
        { icon: <Truck className="h-5 w-5 text-violet-500" />,      label: 'Délai de livraison',value: ss?.deliveryLeadTime },
        { icon: <Award className="h-5 w-5 text-violet-500" />,      label: 'Certification',     value: ss?.certification },
    ].filter(i => i.value)

    if (items.length === 0) {
        return (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center">
                <Package className="h-10 w-10 text-violet-200 mx-auto mb-3" />
                <p className="text-sm text-gray-500">Consultez vos factures, paiements et documents dans le menu.</p>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
            <h3 className="font-semibold text-gray-900 text-sm mb-4 flex items-center gap-2">
                <Package className="h-4 w-4 text-violet-500" /> Profil fournisseur
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {items.map(({ icon, label, value }) => (
                    <div key={label} className="flex items-center gap-3 bg-violet-50/50 rounded-xl p-4">
                        <div className="w-9 h-9 rounded-lg bg-violet-100 flex items-center justify-center shrink-0">
                            {icon}
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">{label}</p>
                            <p className="text-sm font-semibold text-gray-900 mt-0.5">{value}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default function FournisseurPortal() {
    return (
        <PortalRouteGuard tierType="fournisseur">
            <PortalShell
                tierType="fournisseur"
                renderDashboardExtras={(ctx) => <FournisseurDashboard {...ctx} />}
            />
        </PortalRouteGuard>
    )
}
