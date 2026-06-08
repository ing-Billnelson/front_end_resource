"use client";

import { useEffect, useState } from "react";
import { getDocumentGovernanceOverview, setDocumentGovernancePolicy, createDocumentReview } from "@/lib/api";
import { useAuthStore } from "@/lib/stores/auth.store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck } from "lucide-react";

export default function DocumentGovernancePage() {
    const { organizationId } = useAuthStore();
    const [overview, setOverview] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!organizationId) return;
        getDocumentGovernanceOverview(organizationId).catch(() => null).then(setOverview).finally(() => setLoading(false));
    }, [organizationId]);

    const policies: any[] = overview?.policies ?? [];
    const documents: any[] = overview?.documents ?? [];

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Gouvernance Documentaire</h2>
                <p className="text-sm text-gray-500">Politiques, revues et conformité documentaire</p>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-white rounded-xl p-4 shadow-sm border text-center">
                            <ShieldCheck className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                            <p className="text-2xl font-bold">{policies.length}</p>
                            <p className="text-xs text-gray-500">Politiques définies</p>
                        </div>
                        <div className="bg-white rounded-xl p-4 shadow-sm border text-center">
                            <p className="text-2xl font-bold text-green-600">{documents.filter((d: any) => d.status === 'COMPLIANT').length}</p>
                            <p className="text-xs text-gray-500">Documents conformes</p>
                        </div>
                        <div className="bg-white rounded-xl p-4 shadow-sm border text-center">
                            <p className="text-2xl font-bold text-orange-500">{documents.filter((d: any) => d.status === 'PENDING_REVIEW').length}</p>
                            <p className="text-xs text-gray-500">En attente de revue</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                            <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm">Politiques documentaires</div>
                            {!policies.length ? <div className="p-12 text-center text-gray-400 italic">Aucune politique définie</div> : (
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                        <tr>
                                            <th className="px-4 py-3 text-left">Cible</th>
                                            <th className="px-4 py-3 text-left">Catégorie</th>
                                            <th className="px-4 py-3 text-left">Obligation</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {policies.map((p: any, i: number) => (
                                            <tr key={i} className="hover:bg-gray-50">
                                                <td className="px-4 py-3">{p.targetType ?? '—'}</td>
                                                <td className="px-4 py-3"><Badge variant="outline">{p.documentCategory ?? '—'}</Badge></td>
                                                <td className="px-4 py-3"><Badge variant={p.required ? 'default' : 'secondary'}>{p.required ? 'Obligatoire' : 'Facultatif'}</Badge></td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>

                        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                            <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm">Documents à reviser</div>
                            {!documents.length ? <div className="p-12 text-center text-gray-400 italic">Aucun document</div> : (
                                <div className="divide-y">
                                    {documents.map((d: any, i: number) => (
                                        <div key={i} className="px-4 py-3 flex items-center justify-between">
                                            <div>
                                                <p className="font-medium text-sm">{d.name ?? d.fileName ?? `Document #${i + 1}`}</p>
                                                <p className="text-xs text-gray-400">{d.category ?? '—'}</p>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Badge variant={d.status === 'COMPLIANT' ? 'default' : 'secondary'}>{d.status ?? '—'}</Badge>
                                                <Button size="sm" variant="outline" onClick={() => createDocumentReview(d.id, {}).catch(console.error)} className="h-7">
                                                    Reviser
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
