"use client";

import { useEffect, useState } from "react";
import {
    getResources, createResource, updateResource, deleteResource,
    assignResource, unassignResource, reserveResource, maintenanceResource, disposeResource,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Link, Wrench } from "lucide-react";

export default function ResourcesPage() {
    const [resources, setResources] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        getResources().catch(() => []).then(setResources).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleDelete = async (id: string) => { await deleteResource(id).catch(console.error); load(); };
    const handleMaintenance = async (id: string) => { await maintenanceResource(id, { type: 'PREVENTIVE' }).catch(console.error); load(); };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Ressources</h2>
                    <p className="text-sm text-gray-500">{resources.length} ressource{resources.length !== 1 ? 's' : ''}</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvelle ressource
                </Button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total', count: resources.length, color: 'text-blue-600' },
                    { label: 'Disponibles', count: resources.filter((r: any) => r.status === 'AVAILABLE').length, color: 'text-green-600' },
                    { label: 'Affectées', count: resources.filter((r: any) => r.status === 'ASSIGNED').length, color: 'text-orange-500' },
                    { label: 'Maintenance', count: resources.filter((r: any) => r.status === 'MAINTENANCE').length, color: 'text-red-500' },
                ].map(s => (
                    <div key={s.label} className="bg-white rounded-xl p-4 shadow-sm border text-center">
                        <p className={`text-2xl font-bold ${s.color}`}>{s.count}</p>
                        <p className="text-xs text-gray-500">{s.label}</p>
                    </div>
                ))}
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!resources.length ? <div className="p-12 text-center text-gray-400 italic">Aucune ressource</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Nom</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Catégorie</th>
                                    <th className="px-4 py-3 text-left">Localisation</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {resources.map((r: any, i: number) => (
                                    <tr key={r.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{r.name ?? r.designation ?? `Ressource #${i + 1}`}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{r.type ?? r.resourceType ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{r.category ?? '—'}</td>
                                        <td className="px-4 py-3">{r.location ?? r.agencyName ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant={r.status === 'AVAILABLE' ? 'default' : 'secondary'}>{r.status ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center gap-1">
                                            <Button size="sm" variant="outline" className="h-7" onClick={() => handleMaintenance(r.id)}>
                                                <Wrench className="h-3 w-3 mr-1" /> Maintenance
                                            </Button>
                                            <Button size="sm" variant="ghost" onClick={() => handleDelete(r.id)} className="h-7 text-red-500">
                                                <Trash2 className="h-3.5 w-3.5" />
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
