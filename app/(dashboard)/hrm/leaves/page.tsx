"use client";

import { useEffect, useState } from "react";
import { getLeaves, createLeave, updateLeave, deleteLeave, getMedicalRecords } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, CheckCircle, XCircle } from "lucide-react";

export default function HrmLeavesPage() {
    const [leaves, setLeaves] = useState<any[]>([]);
    const [medicalRecords, setMedicalRecords] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'leaves' | 'medical'>('leaves');

    const load = () => {
        setLoading(true);
        Promise.all([
            getLeaves().catch(() => []),
            getMedicalRecords().catch(() => []),
        ]).then(([l, m]) => { setLeaves(l); setMedicalRecords(m); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleApprove = async (id: string) => { await updateLeave(id, { status: 'APPROVED' }).catch(console.error); load(); };
    const handleReject = async (id: string) => { await updateLeave(id, { status: 'REJECTED' }).catch(console.error); load(); };
    const handleDelete = async (id: string) => { await deleteLeave(id).catch(console.error); load(); };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Congés & Absences</h2>
                    <p className="text-sm text-gray-500">{leaves.length} demande{leaves.length !== 1 ? 's' : ''} de congé</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvelle demande
                </Button>
            </div>

            <div className="flex gap-2 border-b pb-2">
                {[{ key: 'leaves', label: `Congés (${leaves.length})` }, { key: 'medical', label: `Dossiers médicaux (${medicalRecords.length})` }].map(t => (
                    <button key={t.key} onClick={() => setTab(t.key as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {tab === 'leaves' && (!leaves.length ? <div className="p-12 text-center text-gray-400 italic">Aucune demande de congé</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Employé</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Du</th>
                                    <th className="px-4 py-3 text-left">Au</th>
                                    <th className="px-4 py-3 text-right">Jours</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {leaves.map((l: any, i: number) => (
                                    <tr key={l.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{l.employeeName ?? l.employee ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{l.leaveType ?? l.type ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{l.startDate ?? '—'}</td>
                                        <td className="px-4 py-3">{l.endDate ?? '—'}</td>
                                        <td className="px-4 py-3 text-right">{l.numberOfDays ?? l.days ?? '—'}</td>
                                        <td className="px-4 py-3">
                                            <Badge variant={l.status === 'APPROVED' ? 'default' : l.status === 'REJECTED' ? 'destructive' : 'secondary'}>
                                                {l.status ?? 'PENDING'}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-3 flex justify-center gap-1">
                                            {l.status === 'PENDING' && (
                                                <>
                                                    <Button size="sm" variant="outline" onClick={() => handleApprove(l.id)} className="h-7 text-green-600">
                                                        <CheckCircle className="h-3 w-3 mr-1" /> Approuver
                                                    </Button>
                                                    <Button size="sm" variant="outline" onClick={() => handleReject(l.id)} className="h-7 text-red-500">
                                                        <XCircle className="h-3 w-3 mr-1" /> Rejeter
                                                    </Button>
                                                </>
                                            )}
                                            <Button size="sm" variant="ghost" onClick={() => handleDelete(l.id)} className="h-7 text-red-500">
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}

                    {tab === 'medical' && (!medicalRecords.length ? <div className="p-12 text-center text-gray-400 italic">Aucun dossier médical</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Employé</th>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {medicalRecords.map((r: any, i: number) => (
                                    <tr key={r.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3">{r.employeeName ?? '—'}</td>
                                        <td className="px-4 py-3">{r.type ?? '—'}</td>
                                        <td className="px-4 py-3">{r.date ?? '—'}</td>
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
