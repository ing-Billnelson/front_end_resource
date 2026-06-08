"use client";

import { useEffect, useState } from "react";
import { getPhysicalSpaces, createPhysicalSpace } from "@/lib/api";
import { useAuthStore } from "@/lib/stores/auth.store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Building2 } from "lucide-react";

export default function ResourcesSpacesPage() {
    const { organizationId } = useAuthStore();
    const [spaces, setSpaces] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!organizationId) return;
        getPhysicalSpaces(organizationId, 'default').catch(() => []).then(setSpaces).finally(() => setLoading(false));
    }, [organizationId]);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Espaces Physiques</h2>
                    <p className="text-sm text-gray-500">{spaces.length} espace{spaces.length !== 1 ? 's' : ''} physique{spaces.length !== 1 ? 's' : ''}</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvel espace
                </Button>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!spaces.length ? (
                        <div className="p-16 text-center">
                            <Building2 className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-400 italic">Aucun espace physique</p>
                        </div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Nom</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Agence</th>
                                    <th className="px-4 py-3 text-left">Parent</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {spaces.map((s: any, i: number) => (
                                    <tr key={s.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{s.name ?? `Espace #${i + 1}`}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{s.type ?? s.spaceType ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{s.agencyName ?? s.agency ?? '—'}</td>
                                        <td className="px-4 py-3">{s.parentName ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge>{s.status ?? '—'}</Badge></td>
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
