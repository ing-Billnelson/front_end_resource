"use client";

import { useEffect, useState } from "react";
import {
    getTreasuryReconciliations, autoReconcile, manualReconcile,
    closeTreasuryReconciliation, getTreasuryBankAccounts,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RefreshCw, Lock } from "lucide-react";

export default function TreasuryReconciliationsPage() {
    const [reconciliations, setReconciliations] = useState<any[]>([]);
    const [bankAccounts, setBankAccounts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        Promise.all([
            getTreasuryReconciliations().catch(() => []),
            getTreasuryBankAccounts().catch(() => []),
        ]).then(([r, ba]) => { setReconciliations(r); setBankAccounts(ba); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleAutoReconcile = async (bankAccountId: string) => {
        await autoReconcile(bankAccountId).catch(console.error);
        load();
    };

    const handleClose = async (id: string) => {
        await closeTreasuryReconciliation(id).catch(console.error);
        load();
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Rapprochements Bancaires</h2>
                    <p className="text-sm text-gray-500">{reconciliations.length} rapprochement{reconciliations.length !== 1 ? 's' : ''}</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <RefreshCw className="h-4 w-4 mr-1" /> Rapprochement manuel
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border">
                    <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm">Lancer un rapprochement automatique</div>
                    <div className="p-4 space-y-2">
                        {bankAccounts.length === 0 ? <p className="text-sm text-gray-400 italic">Aucun compte bancaire</p> : bankAccounts.map((ba: any, i: number) => (
                            <div key={ba.id ?? i} className="flex items-center justify-between p-2 rounded-lg border">
                                <span className="text-sm font-medium">{ba.iban ?? ba.accountNumber ?? `Compte #${i + 1}`}</span>
                                <Button size="sm" variant="outline" onClick={() => handleAutoReconcile(ba.id)} className="h-7">
                                    <RefreshCw className="h-3 w-3 mr-1" /> Auto
                                </Button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm">Rapprochements</div>
                    {loading ? <div className="p-12 text-center text-gray-400">Chargement…</div> : !reconciliations.length ? (
                        <div className="p-12 text-center text-gray-400 italic">Aucun rapprochement</div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Référence</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {reconciliations.map((r: any, i: number) => (
                                    <tr key={r.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-mono text-xs">{r.reference ?? `RAP-${i + 1}`}</td>
                                        <td className="px-4 py-3"><Badge variant={r.status === 'CLOSED' ? 'secondary' : 'default'}>{r.status ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center">
                                            {r.status !== 'CLOSED' && (
                                                <Button size="sm" variant="outline" onClick={() => handleClose(r.id)} className="h-7 text-orange-600">
                                                    <Lock className="h-3 w-3 mr-1" /> Clôturer
                                                </Button>
                                            )}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}
