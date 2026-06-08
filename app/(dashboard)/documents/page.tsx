"use client";

import { useEffect, useState } from "react";
import { getDocumentHub, createDocumentLink, getDocumentHubByTarget, getOrganizationPois } from "@/lib/api";
import { useAuthStore } from "@/lib/stores/auth.store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FolderOpen, Plus, Link } from "lucide-react";

export default function DocumentsPage() {
    const { organizationId } = useAuthStore();
    const [hub, setHub] = useState<any>(null);
    const [pois, setPois] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        if (!organizationId) return;
        setLoading(true);
        Promise.all([
            getDocumentHub(organizationId).catch(() => null),
            getOrganizationPois(organizationId).catch(() => []),
        ]).then(([h, p]) => { setHub(h); setPois(p); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, [organizationId]);

    const documents: any[] = hub?.documents ?? hub?.links ?? [];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Hub Documentaire</h2>
                    <p className="text-sm text-gray-500">{documents.length} document{documents.length !== 1 ? 's' : ''}</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Lier un document
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="px-4 py-3 border-b bg-gray-50 flex items-center gap-2">
                        <FolderOpen className="h-4 w-4 text-blue-500" />
                        <span className="font-semibold text-sm">Documents liés ({documents.length})</span>
                    </div>
                    {loading ? <div className="p-12 text-center text-gray-400">Chargement…</div> : !documents.length ? (
                        <div className="p-12 text-center text-gray-400 italic">Aucun document dans le hub</div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Nom</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Catégorie</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {documents.map((d: any, i: number) => (
                                    <tr key={d.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{d.name ?? d.fileName ?? `Document #${i + 1}`}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{d.type ?? d.documentType ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{d.category ?? d.documentCategory ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge>{d.status ?? '—'}</Badge></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="px-4 py-3 border-b bg-gray-50 flex items-center gap-2">
                        <Link className="h-4 w-4 text-purple-500" />
                        <span className="font-semibold text-sm">Points d'intérêt ({pois.length})</span>
                    </div>
                    {!pois.length ? <div className="p-12 text-center text-gray-400 italic">Aucun POI</div> : (
                        <div className="divide-y">
                            {pois.map((poi: any, i: number) => (
                                <div key={poi.id ?? i} className="px-4 py-3 flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-sm">{poi.name ?? `POI #${i + 1}`}</p>
                                        <p className="text-xs text-gray-400">{poi.type ?? '—'}</p>
                                    </div>
                                    <Badge variant="outline">{poi.status ?? '—'}</Badge>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
