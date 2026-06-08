"use client";

import { useEffect, useState } from "react";
import {
    getWarehouses, createWarehouse, updateWarehouse, deleteWarehouse,
    getWarehouseAssetPortfolio, getInventoryBalance,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Warehouse } from "lucide-react";

export default function WarehousesPage() {
    const [warehouses, setWarehouses] = useState<any[]>([]);
    const [balance, setBalance] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        Promise.all([
            getWarehouses().catch(() => []),
            getInventoryBalance().catch(() => null),
        ]).then(([w, b]) => { setWarehouses(w); setBalance(b); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleDelete = async (id: string) => { await deleteWarehouse(id).catch(console.error); load(); };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Entrepôts</h2>
                    <p className="text-sm text-gray-500">{warehouses.length} entrepôt{warehouses.length !== 1 ? 's' : ''}</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvel entrepôt
                </Button>
            </div>

            {balance && (
                <div className="grid grid-cols-3 gap-4">
                    {Object.entries(balance).slice(0, 3).map(([k, v]) => (
                        <div key={k} className="bg-white rounded-xl p-4 shadow-sm border text-center">
                            <p className="text-xl font-bold text-blue-600">{typeof v === 'number' ? v.toLocaleString() : String(v ?? '—')}</p>
                            <p className="text-xs text-gray-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}</p>
                        </div>
                    ))}
                </div>
            )}

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!warehouses.length ? (
                        <div className="p-16 text-center">
                            <Warehouse className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-gray-400 italic">Aucun entrepôt</p>
                        </div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Nom</th>
                                    <th className="px-4 py-3 text-left">Code</th>
                                    <th className="px-4 py-3 text-left">Localisation</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {warehouses.map((w: any, i: number) => (
                                    <tr key={w.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{w.name ?? `Entrepôt #${i + 1}`}</td>
                                        <td className="px-4 py-3 font-mono">{w.code ?? '—'}</td>
                                        <td className="px-4 py-3">{w.location ?? w.address ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant={w.status === 'ACTIVE' ? 'default' : 'secondary'}>{w.status ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center">
                                            <Button size="sm" variant="ghost" onClick={() => handleDelete(w.id)} className="h-7 text-red-500">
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
