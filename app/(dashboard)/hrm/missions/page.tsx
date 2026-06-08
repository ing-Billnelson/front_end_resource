"use client";

import { useEffect, useState } from "react";
import { getMissionOrders, createMissionOrder, updateMissionOrder } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

export default function HrmMissionsPage() {
    const [missions, setMissions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        getMissionOrders().catch(() => []).then(setMissions).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Ordres de Mission</h2>
                    <p className="text-sm text-gray-500">{missions.length} ordre{missions.length !== 1 ? 's' : ''} de mission</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white"><Plus className="h-4 w-4 mr-1" /> Nouvel ordre</Button>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!missions.length ? <div className="p-12 text-center text-gray-400 italic">Aucun ordre de mission</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Employé</th>
                                    <th className="px-4 py-3 text-left">Destination</th>
                                    <th className="px-4 py-3 text-left">Du</th>
                                    <th className="px-4 py-3 text-left">Au</th>
                                    <th className="px-4 py-3 text-right">Budget</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {missions.map((m: any, i: number) => (
                                    <tr key={m.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{m.employeeName ?? m.employee ?? '—'}</td>
                                        <td className="px-4 py-3">{m.destination ?? '—'}</td>
                                        <td className="px-4 py-3">{m.startDate ?? '—'}</td>
                                        <td className="px-4 py-3">{m.endDate ?? '—'}</td>
                                        <td className="px-4 py-3 text-right font-semibold">{m.budget?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge>{m.status ?? '—'}</Badge></td>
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
