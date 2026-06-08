"use client";

import { useEffect, useState } from "react";
import { getPois, createPoi, deletePoi, linkPoi } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Map } from "lucide-react";

export default function PoiPage() {
    const [pois, setPois] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        getPois().catch(() => []).then(setPois).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleDelete = async (id: string) => { await deletePoi(id).catch(console.error); load(); };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Points d'Intérêt</h2>
                    <p className="text-sm text-gray-500">{pois.length} point{pois.length !== 1 ? 's' : ''} d'intérêt</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouveau POI
                </Button>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!pois.length ? (
                        <div className="p-16 text-center">
                            <Map className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-400 italic">Aucun point d'intérêt</p>
                        </div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Nom</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Coordonnées</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {pois.map((poi: any, i: number) => (
                                    <tr key={poi.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{poi.name ?? `POI #${i + 1}`}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{poi.type ?? poi.poiType ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 font-mono text-xs">{poi.latitude && poi.longitude ? `${poi.latitude}, ${poi.longitude}` : '—'}</td>
                                        <td className="px-4 py-3"><Badge>{poi.status ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center">
                                            <Button size="sm" variant="ghost" onClick={() => handleDelete(poi.id)} className="h-7 text-red-500">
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
