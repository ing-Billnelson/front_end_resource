"use client";

import { useEffect, useState } from "react";
import { getCashRegisters, createCashRegister, assignCashierToRegister, getCashiers, createCashier, getCashierSelfProfile } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Link } from "lucide-react";

export default function CashierRegistersPage() {
    const [registers, setRegisters] = useState<any[]>([]);
    const [cashiers, setCashiers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'registers' | 'cashiers'>('registers');

    const load = () => {
        setLoading(true);
        Promise.all([
            getCashRegisters().catch(() => []),
            getCashiers().catch(() => []),
        ]).then(([r, c]) => { setRegisters(r); setCashiers(c); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Caisses & Caissiers</h2>
                    <p className="text-sm text-gray-500">Gestion des caisses enregistreuses et des caissiers</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvelle caisse
                </Button>
            </div>

            <div className="flex gap-2 border-b pb-2">
                {[{ key: 'registers', label: `Caisses (${registers.length})` }, { key: 'cashiers', label: `Caissiers (${cashiers.length})` }].map(t => (
                    <button key={t.key} onClick={() => setTab(t.key as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {tab === 'registers' && (!registers.length ? <div className="p-12 text-center text-gray-400 italic">Aucune caisse</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Nom</th>
                                    <th className="px-4 py-3 text-left">Agence</th>
                                    <th className="px-4 py-3 text-left">Caissier affecté</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {registers.map((r: any, i: number) => (
                                    <tr key={r.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{r.name ?? `Caisse #${i + 1}`}</td>
                                        <td className="px-4 py-3">{r.agencyName ?? r.agency ?? '—'}</td>
                                        <td className="px-4 py-3">{r.cashierName ?? r.assignedCashier ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant={r.status === 'ACTIVE' ? 'default' : 'secondary'}>{r.status ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center">
                                            <Button size="sm" variant="outline" className="h-7">
                                                <Link className="h-3 w-3 mr-1" /> Affecter
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}

                    {tab === 'cashiers' && (!cashiers.length ? <div className="p-12 text-center text-gray-400 italic">Aucun caissier</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Nom</th>
                                    <th className="px-4 py-3 text-left">Email</th>
                                    <th className="px-4 py-3 text-left">Caisse</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {cashiers.map((c: any, i: number) => (
                                    <tr key={c.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{c.firstName ? `${c.firstName} ${c.lastName}` : c.name ?? `Caissier #${i + 1}`}</td>
                                        <td className="px-4 py-3">{c.email ?? '—'}</td>
                                        <td className="px-4 py-3">{c.cashRegisterName ?? c.assignedRegister ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant={c.active ? 'default' : 'secondary'}>{c.active ? 'Actif' : 'Inactif'}</Badge></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}
                </div>
            )}
        </div>
    );
}
