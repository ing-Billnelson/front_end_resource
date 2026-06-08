"use client";

import { useEffect, useState } from "react";
import { getRecruitments, createRecruitment } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

export default function HrmRecruitmentPage() {
    const [recruitments, setRecruitments] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        getRecruitments().catch(() => []).then(setRecruitments).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const open = recruitments.filter((r: any) => r.status === 'OPEN').length;
    const inProgress = recruitments.filter((r: any) => r.status === 'IN_PROGRESS').length;
    const closed = recruitments.filter((r: any) => r.status === 'CLOSED').length;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Recrutement</h2>
                    <p className="text-sm text-gray-500">{recruitments.length} offre{recruitments.length !== 1 ? 's' : ''} de poste</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white"><Plus className="h-4 w-4 mr-1" /> Nouvelle offre</Button>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm border text-center"><p className="text-2xl font-bold text-green-600">{open}</p><p className="text-xs text-gray-500">Offres ouvertes</p></div>
                <div className="bg-white rounded-xl p-4 shadow-sm border text-center"><p className="text-2xl font-bold text-blue-600">{inProgress}</p><p className="text-xs text-gray-500">En cours</p></div>
                <div className="bg-white rounded-xl p-4 shadow-sm border text-center"><p className="text-2xl font-bold text-gray-400">{closed}</p><p className="text-xs text-gray-500">Clôturées</p></div>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!recruitments.length ? <div className="p-12 text-center text-gray-400 italic">Aucune offre de recrutement</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Poste</th>
                                    <th className="px-4 py-3 text-left">Département</th>
                                    <th className="px-4 py-3 text-right">Candidatures</th>
                                    <th className="px-4 py-3 text-left">Date limite</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {recruitments.map((r: any, i: number) => (
                                    <tr key={r.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{r.position ?? r.title ?? `Poste #${i + 1}`}</td>
                                        <td className="px-4 py-3">{r.department ?? '—'}</td>
                                        <td className="px-4 py-3 text-right">{r.applicationsCount ?? r.candidates ?? '—'}</td>
                                        <td className="px-4 py-3">{r.deadline ?? r.closingDate ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant={r.status === 'OPEN' ? 'default' : 'secondary'}>{r.status ?? '—'}</Badge></td>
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
