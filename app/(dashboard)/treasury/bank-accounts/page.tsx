"use client";

import { useEffect, useState } from "react";
import {
    getTreasuryBankAccounts, createTreasuryBankAccount,
    getTreasuryBankAccountTransactions, createInvoiceSettlement,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Eye } from "lucide-react";

export default function TreasuryBankAccountsPage() {
    const [accounts, setAccounts] = useState<any[]>([]);
    const [selected, setSelected] = useState<any | null>(null);
    const [transactions, setTransactions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [txLoading, setTxLoading] = useState(false);

    const load = () => {
        setLoading(true);
        getTreasuryBankAccounts().catch(() => []).then(setAccounts).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleViewTransactions = async (account: any) => {
        setSelected(account);
        setTxLoading(true);
        const txs = await getTreasuryBankAccountTransactions(account.id).catch(() => []);
        setTransactions(txs);
        setTxLoading(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Comptes Bancaires</h2>
                    <p className="text-sm text-gray-500">{accounts.length} compte{accounts.length !== 1 ? 's' : ''} bancaire{accounts.length !== 1 ? 's' : ''}</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouveau compte
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm text-gray-700">Comptes</div>
                    {loading ? <div className="p-12 text-center text-gray-400">Chargement…</div> : !accounts.length ? (
                        <div className="p-12 text-center text-gray-400 italic">Aucun compte bancaire</div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">IBAN / Numéro</th>
                                    <th className="px-4 py-3 text-left">Banque</th>
                                    <th className="px-4 py-3 text-right">Solde</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {accounts.map((a: any, i: number) => (
                                    <tr key={a.id ?? i} className={`hover:bg-gray-50 ${selected?.id === a.id ? 'bg-blue-50' : ''}`}>
                                        <td className="px-4 py-3 font-mono text-xs">{a.iban ?? a.accountNumber ?? '—'}</td>
                                        <td className="px-4 py-3">{a.bankName ?? a.bank ?? '—'}</td>
                                        <td className="px-4 py-3 text-right font-semibold">{a.balance?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3 flex justify-center">
                                            <Button size="sm" variant="outline" onClick={() => handleViewTransactions(a)} className="h-7">
                                                <Eye className="h-3 w-3 mr-1" /> Transactions
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {selected && (
                    <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                        <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm text-gray-700">
                            Transactions — {selected.iban ?? selected.accountNumber}
                        </div>
                        {txLoading ? <div className="p-12 text-center text-gray-400">Chargement…</div> : !transactions.length ? (
                            <div className="p-12 text-center text-gray-400 italic">Aucune transaction</div>
                        ) : (
                            <table className="w-full text-sm">
                                <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                    <tr>
                                        <th className="px-4 py-3 text-left">Date</th>
                                        <th className="px-4 py-3 text-left">Libellé</th>
                                        <th className="px-4 py-3 text-right">Montant</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {transactions.map((t: any, i: number) => (
                                        <tr key={t.id ?? i} className="hover:bg-gray-50">
                                            <td className="px-4 py-3">{t.date ?? t.valueDate ?? '—'}</td>
                                            <td className="px-4 py-3">{t.label ?? t.description ?? '—'}</td>
                                            <td className={`px-4 py-3 text-right font-semibold ${(t.amount ?? 0) >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                                {t.amount?.toLocaleString() ?? '—'}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
}
