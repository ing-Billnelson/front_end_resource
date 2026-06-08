"use client";

import { useEffect, useState } from "react";
import { getCashierSessions, createCashierSession, closeCashierSession, lockCashierSession } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Lock, XCircle } from "lucide-react";

export default function CashierSessionsPage() {
    const [sessions, setSessions] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        getCashierSessions().catch(() => []).then(setSessions).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleLock = async (id: string) => { await lockCashierSession(id).catch(console.error); load(); };
    const handleClose = async (id: string) => { await closeCashierSession(id, {}).catch(console.error); load(); };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Sessions de Caisse</h2>
                    <p className="text-sm text-gray-500">{sessions.length} session{sessions.length !== 1 ? 's' : ''}</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Ouvrir une session
                </Button>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!sessions.length ? <div className="p-12 text-center text-gray-400 italic">Aucune session de caisse</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">ID Session</th>
                                    <th className="px-4 py-3 text-left">Caissier</th>
                                    <th className="px-4 py-3 text-left">Caisse</th>
                                    <th className="px-4 py-3 text-left">Ouverture</th>
                                    <th className="px-4 py-3 text-right">Fond initial</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {sessions.map((s: any, i: number) => (
                                    <tr key={s.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-mono text-xs">{s.sessionId ?? s.id ?? `SES-${i + 1}`}</td>
                                        <td className="px-4 py-3">{s.cashierName ?? s.cashier ?? '—'}</td>
                                        <td className="px-4 py-3">{s.registerName ?? s.cashRegister ?? '—'}</td>
                                        <td className="px-4 py-3">{s.openedAt ?? s.startDate ?? '—'}</td>
                                        <td className="px-4 py-3 text-right">{s.openingBalance?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant={s.status === 'OPEN' ? 'default' : 'secondary'}>{s.status ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center gap-1">
                                            {s.status === 'OPEN' && (
                                                <>
                                                    <Button size="sm" variant="outline" onClick={() => handleLock(s.id)} className="h-7">
                                                        <Lock className="h-3 w-3 mr-1" /> Verrouiller
                                                    </Button>
                                                    <Button size="sm" variant="outline" onClick={() => handleClose(s.id)} className="h-7 text-red-500">
                                                        <XCircle className="h-3 w-3 mr-1" /> Clôturer
                                                    </Button>
                                                </>
                                            )}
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
