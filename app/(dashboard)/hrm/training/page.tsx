"use client";

import { useEffect, useState } from "react";
import { getTrainings, createTraining, getTrainingBudget, getSkills, createSkill } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

export default function HrmTrainingPage() {
    const [trainings, setTrainings] = useState<any[]>([]);
    const [skills, setSkills] = useState<any[]>([]);
    const [budget, setBudget] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'trainings' | 'skills'>('trainings');

    const load = () => {
        setLoading(true);
        Promise.all([
            getTrainings().catch(() => []),
            getSkills().catch(() => []),
            getTrainingBudget().catch(() => null),
        ]).then(([t, s, b]) => { setTrainings(t); setSkills(s); setBudget(b); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Formation & Compétences</h2>
                    <p className="text-sm text-gray-500">Plan de formation, sessions et référentiel de compétences</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white"><Plus className="h-4 w-4 mr-1" /> Nouvelle formation</Button>
            </div>

            {budget && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center gap-4">
                    <div className="text-center">
                        <p className="text-xl font-bold text-blue-700">{budget.totalBudget?.toLocaleString() ?? '—'} XAF</p>
                        <p className="text-xs text-blue-500">Budget formation</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xl font-bold text-orange-500">{budget.usedBudget?.toLocaleString() ?? '—'} XAF</p>
                        <p className="text-xs text-orange-400">Utilisé</p>
                    </div>
                    <div className="text-center">
                        <p className="text-xl font-bold text-green-600">{budget.remainingBudget?.toLocaleString() ?? '—'} XAF</p>
                        <p className="text-xs text-green-500">Disponible</p>
                    </div>
                </div>
            )}

            <div className="flex gap-2 border-b pb-2">
                {[{ key: 'trainings', label: `Formations (${trainings.length})` }, { key: 'skills', label: `Compétences (${skills.length})` }].map(t => (
                    <button key={t.key} onClick={() => setTab(t.key as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {tab === 'trainings' && (!trainings.length ? <div className="p-12 text-center text-gray-400 italic">Aucune formation</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Intitulé</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Dates</th>
                                    <th className="px-4 py-3 text-right">Coût</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {trainings.map((t: any, i: number) => (
                                    <tr key={t.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{t.title ?? t.name ?? `Formation #${i + 1}`}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{t.type ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{t.startDate ?? '—'} → {t.endDate ?? '—'}</td>
                                        <td className="px-4 py-3 text-right">{t.cost?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge>{t.status ?? '—'}</Badge></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}

                    {tab === 'skills' && (!skills.length ? <div className="p-12 text-center text-gray-400 italic">Aucune compétence</div> : (
                        <div className="p-4 flex flex-wrap gap-2">
                            {skills.map((s: any, i: number) => (
                                <Badge key={i} variant="outline" className="px-3 py-1.5 text-sm">
                                    {s.name ?? s.label ?? `Compétence #${i + 1}`}
                                </Badge>
                            ))}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
