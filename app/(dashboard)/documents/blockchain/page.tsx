"use client";

import { useEffect, useState } from "react";
import {
    getBlockchainBlocks, getBlockchainTransactions, getBlockchainWallets,
    createBlockchainAnchor, createBlockchainWallet, validateBlockchain,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Shield, Plus, CheckCircle, Wallet } from "lucide-react";

export default function BlockchainPage() {
    const [blocks, setBlocks] = useState<any[]>([]);
    const [transactions, setTransactions] = useState<any[]>([]);
    const [wallets, setWallets] = useState<any[]>([]);
    const [validation, setValidation] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'blocks' | 'transactions' | 'wallets'>('blocks');

    const load = () => {
        setLoading(true);
        Promise.all([
            getBlockchainBlocks().catch(() => []),
            getBlockchainTransactions().catch(() => []),
            getBlockchainWallets().catch(() => []),
        ]).then(([b, t, w]) => { setBlocks(b); setTransactions(t); setWallets(w); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleValidate = async () => {
        const result = await validateBlockchain().catch(() => null);
        setValidation(result);
    };

    const handleAnchor = async () => {
        await createBlockchainAnchor({ timestamp: new Date().toISOString() }).catch(console.error);
        load();
    };

    const TABS = [
        { key: 'blocks', label: `Blocs (${blocks.length})` },
        { key: 'transactions', label: `Transactions (${transactions.length})` },
        { key: 'wallets', label: `Wallets (${wallets.length})` },
    ] as const;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Blockchain & Ancrage</h2>
                    <p className="text-sm text-gray-500">Intégrité cryptographique et preuve d'existence</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleValidate}>
                        <CheckCircle className="h-4 w-4 mr-1" /> Valider chaîne
                    </Button>
                    <Button size="sm" variant="outline" onClick={handleAnchor}>
                        <Shield className="h-4 w-4 mr-1" /> Ancrer preuve
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => createBlockchainWallet({}).catch(console.error).then(load)}>
                        <Wallet className="h-4 w-4 mr-1" /> Nouveau wallet
                    </Button>
                </div>
            </div>

            {validation && (
                <div className={`rounded-xl p-4 border flex items-center gap-3 ${validation.valid ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                    {validation.valid ? <CheckCircle className="h-5 w-5 text-green-600" /> : <Shield className="h-5 w-5 text-red-500" />}
                    <div>
                        <p className="font-medium">{validation.valid ? 'Chaîne valide' : 'Chaîne invalide'}</p>
                        <p className="text-xs">{validation.message ?? '—'}</p>
                    </div>
                </div>
            )}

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
                    {tab === 'blocks' && (!blocks.length ? <div className="p-12 text-center text-gray-400 italic">Aucun bloc</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Index</th>
                                    <th className="px-4 py-3 text-left">Hash</th>
                                    <th className="px-4 py-3 text-left">Hash précédent</th>
                                    <th className="px-4 py-3 text-left">Timestamp</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {blocks.map((b: any, i: number) => (
                                    <tr key={b.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-bold">{b.index ?? i}</td>
                                        <td className="px-4 py-3 font-mono text-xs truncate max-w-xs">{b.hash ?? '—'}</td>
                                        <td className="px-4 py-3 font-mono text-xs truncate max-w-xs">{b.previousHash ?? '—'}</td>
                                        <td className="px-4 py-3">{b.timestamp ?? '—'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}

                    {tab === 'transactions' && (!transactions.length ? <div className="p-12 text-center text-gray-400 italic">Aucune transaction</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Hash</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-left">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {transactions.map((t: any, i: number) => (
                                    <tr key={t.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-mono text-xs truncate max-w-xs">{t.hash ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{t.type ?? '—'}</Badge></td>
                                        <td className="px-4 py-3"><Badge>{t.status ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{t.createdAt ?? t.timestamp ?? '—'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}

                    {tab === 'wallets' && (!wallets.length ? <div className="p-12 text-center text-gray-400 italic">Aucun wallet</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Adresse</th>
                                    <th className="px-4 py-3 text-left">Propriétaire</th>
                                    <th className="px-4 py-3 text-right">Solde</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {wallets.map((w: any, i: number) => (
                                    <tr key={w.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-mono text-xs truncate max-w-xs">{w.address ?? '—'}</td>
                                        <td className="px-4 py-3">{w.owner ?? w.ownerName ?? '—'}</td>
                                        <td className="px-4 py-3 text-right font-semibold">{w.balance?.toLocaleString() ?? '0'}</td>
                                        <td className="px-4 py-3"><Badge>{w.status ?? '—'}</Badge></td>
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
