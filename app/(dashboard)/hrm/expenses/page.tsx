"use client";

import { useEffect, useState } from "react";
import { getExpenses, createExpense, updateExpense, deleteExpense } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, CheckCircle } from "lucide-react";

export default function HrmExpensesPage() {
    const [expenses, setExpenses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        getExpenses().catch(() => []).then(setExpenses).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleApprove = async (id: string) => { await updateExpense(id, { status: 'APPROVED' }).catch(console.error); load(); };
    const handleDelete = async (id: string) => { await deleteExpense(id).catch(console.error); load(); };

    const total = expenses.reduce((sum: number, e: any) => sum + (e.amount ?? 0), 0);
    const pending = expenses.filter((e: any) => e.status === 'PENDING').length;
    const approved = expenses.filter((e: any) => e.status === 'APPROVED').length;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Notes de Frais</h2>
                    <p className="text-sm text-gray-500">{expenses.length} note{expenses.length !== 1 ? 's' : ''} de frais</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvelle note
                </Button>
            </div>

            <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-xl p-4 shadow-sm border text-center">
                    <p className="text-2xl font-bold text-blue-600">{total.toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Total XAF</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border text-center">
                    <p className="text-2xl font-bold text-orange-500">{pending}</p>
                    <p className="text-xs text-gray-500">En attente</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border text-center">
                    <p className="text-2xl font-bold text-green-600">{approved}</p>
                    <p className="text-xs text-gray-500">Approuvées</p>
                </div>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!expenses.length ? <div className="p-12 text-center text-gray-400 italic">Aucune note de frais</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Employé</th>
                                    <th className="px-4 py-3 text-left">Catégorie</th>
                                    <th className="px-4 py-3 text-left">Date</th>
                                    <th className="px-4 py-3 text-right">Montant</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {expenses.map((e: any, i: number) => (
                                    <tr key={e.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{e.employeeName ?? e.employee ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{e.category ?? e.expenseType ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{e.date ?? e.expenseDate ?? '—'}</td>
                                        <td className="px-4 py-3 text-right font-semibold">{e.amount?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant={e.status === 'APPROVED' ? 'default' : 'secondary'}>{e.status ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center gap-1">
                                            {e.status === 'PENDING' && (
                                                <Button size="sm" variant="outline" onClick={() => handleApprove(e.id)} className="h-7 text-green-600">
                                                    <CheckCircle className="h-3 w-3 mr-1" /> Approuver
                                                </Button>
                                            )}
                                            <Button size="sm" variant="ghost" onClick={() => handleDelete(e.id)} className="h-7 text-red-500">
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
