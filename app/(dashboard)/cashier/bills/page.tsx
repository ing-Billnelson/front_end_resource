"use client";

import { useEffect, useState } from "react";
import {
    getCashierBills, createCashierBill, payCashierBill,
    importAccountingInvoiceToBill, syncBillLinkedService,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, CreditCard, RefreshCw } from "lucide-react";

export default function CashierBillsPage() {
    const [bills, setBills] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        getCashierBills().catch(() => []).then(setBills).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handlePay = async (id: string) => { await payCashierBill({ billId: id }).catch(console.error); load(); };
    const handleSync = async (id: string) => { await syncBillLinkedService(id).catch(console.error); load(); };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Factures Caisse</h2>
                    <p className="text-sm text-gray-500">{bills.length} facture{bills.length !== 1 ? 's' : ''}</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvelle facture
                </Button>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!bills.length ? <div className="p-12 text-center text-gray-400 italic">Aucune facture caisse</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">N° Facture</th>
                                    <th className="px-4 py-3 text-left">Client</th>
                                    <th className="px-4 py-3 text-right">Montant</th>
                                    <th className="px-4 py-3 text-left">Mode paiement</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {bills.map((b: any, i: number) => (
                                    <tr key={b.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-mono">{b.billNumber ?? b.reference ?? `BILL-${i + 1}`}</td>
                                        <td className="px-4 py-3">{b.clientName ?? b.customer ?? '—'}</td>
                                        <td className="px-4 py-3 text-right font-semibold">{b.totalAmount?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{b.paymentMode ?? b.paymentMethod ?? '—'}</Badge></td>
                                        <td className="px-4 py-3"><Badge variant={b.status === 'PAID' ? 'default' : 'secondary'}>{b.status ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center gap-1">
                                            {b.status !== 'PAID' && (
                                                <Button size="sm" variant="outline" onClick={() => handlePay(b.id)} className="h-7 text-green-600">
                                                    <CreditCard className="h-3 w-3 mr-1" /> Encaisser
                                                </Button>
                                            )}
                                            <Button size="sm" variant="ghost" onClick={() => handleSync(b.id)} className="h-7">
                                                <RefreshCw className="h-3 w-3" />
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
