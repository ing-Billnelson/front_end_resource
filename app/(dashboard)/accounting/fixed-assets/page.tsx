"use client";

import { useEffect, useState } from "react";
import {
    getFixedAssets, createFixedAsset, generateFixedAssetSchedule, postDepreciation,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Calendar, TrendingDown } from "lucide-react";

export default function FixedAssetsPage() {
    const [assets, setAssets] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        getFixedAssets().catch(() => []).then(setAssets).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleGenerateSchedule = async (id: string) => { await generateFixedAssetSchedule(id).catch(console.error); load(); };
    const handlePostDepreciation = async () => { await postDepreciation().catch(console.error); load(); };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Immobilisations</h2>
                    <p className="text-sm text-gray-500">{assets.length} immobilisation{assets.length !== 1 ? 's' : ''} enregistrée{assets.length !== 1 ? 's' : ''}</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handlePostDepreciation}>
                        <TrendingDown className="h-4 w-4 mr-1" /> Comptabiliser amortissements
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Plus className="h-4 w-4 mr-1" /> Nouvelle immobilisation
                    </Button>
                </div>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!assets.length ? (
                        <div className="p-12 text-center text-gray-400 italic">Aucune immobilisation</div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Désignation</th>
                                    <th className="px-4 py-3 text-left">Catégorie</th>
                                    <th className="px-4 py-3 text-right">Valeur d'acquisition</th>
                                    <th className="px-4 py-3 text-right">Amortissement cumulé</th>
                                    <th className="px-4 py-3 text-left">Date mise en service</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {assets.map((a: any, i: number) => (
                                    <tr key={a.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{a.designation ?? a.name ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{a.category ?? a.type ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 text-right">{a.acquisitionValue?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3 text-right text-orange-600">{a.accumulatedDepreciation?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3">{a.commissioningDate ?? a.acquisitionDate ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge>{a.status ?? 'ACTIVE'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center">
                                            <Button size="sm" variant="outline" onClick={() => handleGenerateSchedule(a.id)} className="h-7">
                                                <Calendar className="h-3 w-3 mr-1" /> Plan amort.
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
