"use client";

import { useEffect, useState } from "react";
import { getTaxDeclarations, createTaxDeclaration, generateTaxDeclaration } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Zap } from "lucide-react";

export default function TaxDeclarationsPage() {
    const [declarations, setDeclarations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        getTaxDeclarations().catch(() => []).then(setDeclarations).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleGenerate = async () => {
        await generateTaxDeclaration({}).catch(console.error);
        load();
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Déclarations Fiscales</h2>
                    <p className="text-sm text-gray-500">{declarations.length} déclaration{declarations.length !== 1 ? 's' : ''}</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleGenerate}>
                        <Zap className="h-4 w-4 mr-1" /> Générer
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Plus className="h-4 w-4 mr-1" /> Nouvelle déclaration
                    </Button>
                </div>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!declarations.length ? (
                        <div className="p-12 text-center text-gray-400 italic">Aucune déclaration fiscale</div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Référence</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Période</th>
                                    <th className="px-4 py-3 text-right">Montant</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {declarations.map((d: any, i: number) => (
                                    <tr key={d.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-mono">{d.reference ?? `DECL-${i + 1}`}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{d.type ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{d.period ?? d.periodCode ?? '—'}</td>
                                        <td className="px-4 py-3 text-right font-semibold">{d.amount?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge>{d.status ?? '—'}</Badge></td>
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
