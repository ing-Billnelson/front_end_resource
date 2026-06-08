"use client";

import { useEffect, useState } from "react";
import {
    getCashierMovements, getCashierAccounts, getCashierReconciliations,
    withdrawFromAccount, transferBetweenAccounts, createFundRequest,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, ArrowDownLeft, ArrowUpRight } from "lucide-react";

export default function CashierMovementsPage() {
    const [movements, setMovements] = useState<any[]>([]);
    const [accounts, setAccounts] = useState<any[]>([]);
    const [reconciliations, setReconciliations] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'movements' | 'accounts' | 'reconciliations'>('movements');

    const load = () => {
        setLoading(true);
        Promise.all([
            getCashierMovements().catch(() => []),
            getCashierAccounts().catch(() => []),
            getCashierReconciliations().catch(() => []),
        ]).then(([m, a, r]) => { setMovements(m); setAccounts(a); setReconciliations(r); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleFundRequest = async () => { await createFundRequest({ amount: 0 }).catch(console.error); load(); };

    const TABS = [
        { key: 'movements', label: `Mouvements (${movements.length})` },
        { key: 'accounts', label: `Comptes (${accounts.length})` },
        { key: 'reconciliations', label: `Écarts (${reconciliations.length})` },
    ] as const;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Mouvements de Caisse</h2>
                    <p className="text-sm text-gray-500">Mouvements, comptes et rapprochements</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleFundRequest}>Demande approvisionnement</Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white"><Plus className="h-4 w-4 mr-1" /> Mouvement</Button>
                </div>
            </div>

            <div className="flex gap-2 border-b pb-2">
                {TABS.map(t => (
                    <button key={t.key} onClick={() => setTab(t.key as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {tab === 'movements' && (!movements.length ? <div className="p-12 text-center text-gray-400 italic">Aucun mouvement</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Date</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Libellé</th>
                                    <th className="px-4 py-3 text-right">Montant</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {movements.map((m: any, i: number) => (
                                    <tr key={m.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3">{m.date ?? m.createdAt ?? '—'}</td>
                                        <td className="px-4 py-3">
                                            <Badge variant="outline">{m.type ?? '—'}</Badge>
                                        </td>
                                        <td className="px-4 py-3">{m.label ?? m.description ?? '—'}</td>
                                        <td className={`px-4 py-3 text-right font-semibold flex items-center justify-end gap-1 ${(m.amount ?? 0) >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                            {(m.amount ?? 0) >= 0 ? <ArrowDownLeft className="h-3 w-3" /> : <ArrowUpRight className="h-3 w-3" />}
                                            {m.amount?.toLocaleString() ?? '—'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}

                    {tab === 'accounts' && (!accounts.length ? <div className="p-12 text-center text-gray-400 italic">Aucun compte de caisse</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Compte</th>
                                    <th className="px-4 py-3 text-right">Solde</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {accounts.map((a: any, i: number) => (
                                    <tr key={a.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{a.name ?? a.accountId ?? `Compte #${i + 1}`}</td>
                                        <td className="px-4 py-3 text-right font-semibold">{a.balance?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge>{a.status ?? '—'}</Badge></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}

                    {tab === 'reconciliations' && (!reconciliations.length ? <div className="p-12 text-center text-gray-400 italic">Aucun écart de caisse</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Référence</th>
                                    <th className="px-4 py-3 text-right">Écart</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {reconciliations.map((r: any, i: number) => (
                                    <tr key={r.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3">{r.reference ?? `ECART-${i + 1}`}</td>
                                        <td className="px-4 py-3 text-right text-red-500 font-semibold">{r.gap?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant="secondary">{r.status ?? '—'}</Badge></td>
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
