"use client";

import { useEffect, useState } from "react";
import { getBanks, createBank, updateBank, deleteBank, getTransactionTypes, createTransactionType } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2 } from "lucide-react";

export default function TreasuryBanksPage() {
    const [banks, setBanks] = useState<any[]>([]);
    const [transactionTypes, setTransactionTypes] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'banks' | 'types'>('banks');

    const load = () => {
        setLoading(true);
        Promise.all([
            getBanks().catch(() => []),
            getTransactionTypes().catch(() => []),
        ]).then(([b, t]) => { setBanks(b); setTransactionTypes(t); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleDeleteBank = async (id: string) => { await deleteBank(id).catch(console.error); load(); };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Référentiel Bancaire</h2>
                    <p className="text-sm text-gray-500">Banques et types de transactions</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvelle banque
                </Button>
            </div>

            <div className="flex gap-2 border-b pb-2">
                {[{ key: 'banks', label: `Banques (${banks.length})` }, { key: 'types', label: `Types de transactions (${transactionTypes.length})` }].map(t => (
                    <button key={t.key} onClick={() => setTab(t.key as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {tab === 'banks' && (!banks.length ? <div className="p-12 text-center text-gray-400 italic">Aucune banque</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Code</th>
                                    <th className="px-4 py-3 text-left">Nom</th>
                                    <th className="px-4 py-3 text-left">Pays</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {banks.map((b: any, i: number) => (
                                    <tr key={b.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-mono font-bold">{b.code ?? '—'}</td>
                                        <td className="px-4 py-3">{b.name ?? '—'}</td>
                                        <td className="px-4 py-3">{b.country ?? '—'}</td>
                                        <td className="px-4 py-3 flex justify-center">
                                            <Button size="sm" variant="ghost" onClick={() => handleDeleteBank(b.id)} className="h-7 text-red-500">
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}
                    {tab === 'types' && (!transactionTypes.length ? <div className="p-12 text-center text-gray-400 italic">Aucun type de transaction</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Code</th>
                                    <th className="px-4 py-3 text-left">Libellé</th>
                                    <th className="px-4 py-3 text-left">Catégorie</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {transactionTypes.map((t: any, i: number) => (
                                    <tr key={t.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-mono">{t.code ?? '—'}</td>
                                        <td className="px-4 py-3">{t.label ?? t.name ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{t.category ?? '—'}</Badge></td>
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
