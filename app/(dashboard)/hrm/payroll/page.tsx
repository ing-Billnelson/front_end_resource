"use client";

import { useEffect, useState } from "react";
import {
    getPayrolls, createPayroll, updatePayroll,
    getSocialDeclarations, createSocialDeclaration,
    getTimesheets, createTimesheet, getHrmKpis,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, DollarSign } from "lucide-react";

export default function HrmPayrollPage() {
    const [payrolls, setPayrolls] = useState<any[]>([]);
    const [declarations, setDeclarations] = useState<any[]>([]);
    const [timesheets, setTimesheets] = useState<any[]>([]);
    const [kpis, setKpis] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'payrolls' | 'declarations' | 'timesheets'>('payrolls');

    const load = () => {
        setLoading(true);
        Promise.all([
            getPayrolls().catch(() => []),
            getSocialDeclarations().catch(() => []),
            getTimesheets().catch(() => []),
            getHrmKpis().catch(() => null),
        ]).then(([p, d, t, k]) => { setPayrolls(p); setDeclarations(d); setTimesheets(t); setKpis(k); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const TABS = [
        { key: 'payrolls', label: `Bulletins de paie (${payrolls.length})` },
        { key: 'declarations', label: `Déclarations sociales (${declarations.length})` },
        { key: 'timesheets', label: `Feuilles de temps (${timesheets.length})` },
    ] as const;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Paie & Déclarations Sociales</h2>
                    <p className="text-sm text-gray-500">Bulletins de salaire, déclarations et feuilles de temps</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouveau bulletin
                </Button>
            </div>

            {kpis && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {Object.entries(kpis).slice(0, 4).map(([k, v]) => (
                        <div key={k} className="bg-white rounded-xl p-4 shadow-sm border text-center">
                            <p className="text-2xl font-bold text-blue-600">{typeof v === 'number' ? v.toLocaleString() : String(v)}</p>
                            <p className="text-xs text-gray-500 capitalize mt-1">{k.replace(/([A-Z])/g, ' $1')}</p>
                        </div>
                    ))}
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
                    {tab === 'payrolls' && (!payrolls.length ? <div className="p-12 text-center text-gray-400 italic">Aucun bulletin de paie</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Employé</th>
                                    <th className="px-4 py-3 text-left">Période</th>
                                    <th className="px-4 py-3 text-right">Brut</th>
                                    <th className="px-4 py-3 text-right">Net</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {payrolls.map((p: any, i: number) => (
                                    <tr key={p.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{p.employeeName ?? p.employee ?? `Employé #${i + 1}`}</td>
                                        <td className="px-4 py-3">{p.period ?? p.month ?? '—'}</td>
                                        <td className="px-4 py-3 text-right">{p.grossSalary?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3 text-right font-semibold text-green-600">{p.netSalary?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge>{p.status ?? '—'}</Badge></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}

                    {tab === 'declarations' && (!declarations.length ? <div className="p-12 text-center text-gray-400 italic">Aucune déclaration</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Type</th>
                                    <th className="px-4 py-3 text-left">Période</th>
                                    <th className="px-4 py-3 text-right">Montant</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {declarations.map((d: any, i: number) => (
                                    <tr key={d.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3"><Badge variant="outline">{d.type ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{d.period ?? '—'}</td>
                                        <td className="px-4 py-3 text-right font-semibold">{d.amount?.toLocaleString() ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge>{d.status ?? '—'}</Badge></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}

                    {tab === 'timesheets' && (!timesheets.length ? <div className="p-12 text-center text-gray-400 italic">Aucune feuille de temps</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Employé</th>
                                    <th className="px-4 py-3 text-left">Semaine</th>
                                    <th className="px-4 py-3 text-right">Heures</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {timesheets.map((t: any, i: number) => (
                                    <tr key={t.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3">{t.employeeName ?? '—'}</td>
                                        <td className="px-4 py-3">{t.week ?? t.period ?? '—'}</td>
                                        <td className="px-4 py-3 text-right">{t.totalHours ?? '—'}h</td>
                                        <td className="px-4 py-3"><Badge>{t.status ?? '—'}</Badge></td>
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
