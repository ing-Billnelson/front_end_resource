"use client";

import { useEffect, useState } from "react";
import {
    getOrganizationAdvancedAssets, getOrganizationAssetPortfolio,
    getResourceAssetProfile, updateResourceAssetProfile, retireResource,
} from "@/lib/api";
import { useAuthStore } from "@/lib/stores/auth.store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { HardDrive, TrendingDown } from "lucide-react";

export default function ResourcesAssetsPage() {
    const { organizationId } = useAuthStore();
    const [assets, setAssets] = useState<any[]>([]);
    const [portfolio, setPortfolio] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const load = () => {
        if (!organizationId) return;
        setLoading(true);
        Promise.all([
            getOrganizationAdvancedAssets(organizationId).catch(() => []),
            getOrganizationAssetPortfolio(organizationId).catch(() => null),
        ]).then(([a, p]) => { setAssets(a); setPortfolio(p); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, [organizationId]);

    const handleRetire = async (id: string) => { await retireResource(id, {}).catch(console.error); load(); };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Actifs Avancés</h2>
                <p className="text-sm text-gray-500">Portefeuille d'actifs et gestion avancée</p>
            </div>

            {portfolio && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(portfolio).slice(0, 4).map(([k, v]) => (
                        <div key={k} className="bg-white rounded-xl p-4 shadow-sm border text-center">
                            <HardDrive className="h-6 w-6 text-blue-500 mx-auto mb-2" />
                            <p className="text-xl font-bold">{typeof v === 'number' ? v.toLocaleString() : String(v ?? '—')}</p>
                            <p className="text-xs text-gray-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}</p>
                        </div>
                    ))}
                </div>
            )}

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!assets.length ? <div className="p-12 text-center text-gray-400 italic">Aucun actif avancé</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Désignation</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-right">Valeur nette</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {assets.map((a: any, i: number) => (
                                    <tr key={a.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{a.name ?? a.designation ?? `Actif #${i + 1}`}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{a.type ?? a.assetType ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 text-right font-semibold">{a.netValue?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge>{a.status ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center">
                                            <Button size="sm" variant="outline" onClick={() => handleRetire(a.id)} className="h-7 text-orange-600">
                                                <TrendingDown className="h-3 w-3 mr-1" /> Retirer
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            )}
        </div>
    );
}
