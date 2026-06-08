"use client";

import { useEffect, useState } from "react";
import { getTreasuryTransactions, createTreasuryTransaction, getAuditLogs, getTodayAuditLogs } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

export default function TreasuryTransactionsPage() {
    const [transactions, setTransactions] = useState<any[]>([]);
    const [auditLogs, setAuditLogs] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        Promise.all([
            getTreasuryTransactions().catch(() => []),
            getTodayAuditLogs().catch(() => []),
        ]).then(([tx, al]) => { setTransactions(tx); setAuditLogs(al); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Transactions Bancaires</h2>
                    <p className="text-sm text-gray-500">{transactions.length} transaction{transactions.length !== 1 ? 's' : ''}</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvelle transaction
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm">Transactions</div>
                    {loading ? <div className="p-12 text-center text-gray-400">Chargement…</div> : !transactions.length ? (
                        <div className="p-12 text-center text-gray-400 italic">Aucune transaction</div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Référence</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Date</th>
                                    <th className="px-4 py-3 text-right">Montant</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {transactions.map((t: any, i: number) => (
                                    <tr key={t.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-mono text-xs">{t.reference ?? `TX-${i + 1}`}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{t.type ?? t.transactionType ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{t.date ?? t.valueDate ?? '—'}</td>
                                        <td className={`px-4 py-3 text-right font-semibold ${(t.amount ?? 0) >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                            {t.amount?.toLocaleString() ?? '—'}
                                        </td>
                                        <td className="px-4 py-3"><Badge>{t.status ?? '—'}</Badge></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm">Audit du jour ({auditLogs.length})</div>
                    <div className="divide-y">
                        {!auditLogs.length ? <div className="p-8 text-center text-gray-400 italic text-sm">Aucun audit aujourd'hui</div> : auditLogs.slice(0, 10).map((a: any, i: number) => (
                            <div key={i} className="px-4 py-3 text-xs">
                                <p className="font-medium text-gray-700">{a.action ?? a.module ?? '—'}</p>
                                <p className="text-gray-400">{a.createdAt ?? a.date ?? '—'}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
