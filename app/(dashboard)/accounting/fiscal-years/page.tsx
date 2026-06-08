"use client";

import { useEffect, useState } from "react";
import {
    getAccountingFiscalYears, createAccountingFiscalYear, closeAccountingFiscalYear,
    getAccountingPeriods, createAccountingPeriod, closeAccountingPeriod,
    getClosingRuns, createClosingRun, completeClosingRun, getClosingPreview,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Lock, Eye } from "lucide-react";

export default function AccountingFiscalYearsPage() {
    const [fiscalYears, setFiscalYears] = useState<any[]>([]);
    const [periods, setPeriods] = useState<any[]>([]);
    const [closingRuns, setClosingRuns] = useState<any[]>([]);
    const [closingPreview, setClosingPreview] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'years' | 'periods' | 'closing'>('years');

    const load = () => {
        setLoading(true);
        Promise.all([
            getAccountingFiscalYears().catch(() => []),
            getAccountingPeriods().catch(() => []),
            getClosingRuns().catch(() => []),
            getClosingPreview().catch(() => null),
        ]).then(([fy, p, cr, cp]) => {
            setFiscalYears(fy); setPeriods(p); setClosingRuns(cr); setClosingPreview(cp);
        }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleCloseFiscalYear = async (id: string) => { await closeAccountingFiscalYear(id).catch(console.error); load(); };
    const handleClosePeriod = async (id: string) => { await closeAccountingPeriod(id).catch(console.error); load(); };
    const handleCompleteClosingRun = async (id: string) => { await completeClosingRun(id).catch(console.error); load(); };

    const TABS = [
        { key: 'years', label: `Exercices (${fiscalYears.length})` },
        { key: 'periods', label: `Périodes (${periods.length})` },
        { key: 'closing', label: `Clôtures (${closingRuns.length})` },
    ] as const;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Exercices & Périodes</h2>
                    <p className="text-sm text-gray-500">Gestion des exercices fiscaux, périodes et clôtures</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvel exercice
                </Button>
            </div>

            {closingPreview && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center gap-3">
                    <Eye className="h-5 w-5 text-blue-600 flex-shrink-0" />
                    <div className="text-sm">
                        <p className="font-medium text-blue-800">Prévisualisation de clôture disponible</p>
                        <p className="text-blue-600">{closingPreview.summary ?? 'Voir les détails de la prochaine clôture'}</p>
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
                <>
                    {tab === 'years' && (
                        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                            {!fiscalYears.length ? <div className="p-12 text-center text-gray-400 italic">Aucun exercice</div> : (
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                        <tr>
                                            <th className="px-4 py-3 text-left">Code</th>
                                            <th className="px-4 py-3 text-left">Début</th>
                                            <th className="px-4 py-3 text-left">Fin</th>
                                            <th className="px-4 py-3 text-left">Statut</th>
                                            <th className="px-4 py-3 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {fiscalYears.map((fy: any, i: number) => (
                                            <tr key={fy.id ?? i} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 font-mono font-bold">{fy.code ?? fy.name ?? `EX-${i + 1}`}</td>
                                                <td className="px-4 py-3">{fy.startDate ?? '—'}</td>
                                                <td className="px-4 py-3">{fy.endDate ?? '—'}</td>
                                                <td className="px-4 py-3"><Badge variant={fy.status === 'CLOSED' ? 'secondary' : 'default'}>{fy.status ?? 'OPEN'}</Badge></td>
                                                <td className="px-4 py-3 flex justify-center">
                                                    {fy.status !== 'CLOSED' && (
                                                        <Button size="sm" variant="outline" onClick={() => handleCloseFiscalYear(fy.id)} className="h-7 text-orange-600">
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
                    )}

                    {tab === 'periods' && (
                        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                            {!periods.length ? <div className="p-12 text-center text-gray-400 italic">Aucune période</div> : (
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                        <tr>
                                            <th className="px-4 py-3 text-left">Code</th>
                                            <th className="px-4 py-3 text-left">Début</th>
                                            <th className="px-4 py-3 text-left">Fin</th>
                                            <th className="px-4 py-3 text-left">Statut</th>
                                            <th className="px-4 py-3 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {periods.map((p: any, i: number) => (
                                            <tr key={p.id ?? i} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 font-mono">{p.code ?? `P-${i + 1}`}</td>
                                                <td className="px-4 py-3">{p.startDate ?? '—'}</td>
                                                <td className="px-4 py-3">{p.endDate ?? '—'}</td>
                                                <td className="px-4 py-3"><Badge variant={p.status === 'CLOSED' ? 'secondary' : 'default'}>{p.status ?? 'OPEN'}</Badge></td>
                                                <td className="px-4 py-3 flex justify-center">
                                                    {p.status !== 'CLOSED' && (
                                                        <Button size="sm" variant="outline" onClick={() => handleClosePeriod(p.id)} className="h-7 text-orange-600">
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
                    )}

                    {tab === 'closing' && (
                        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                            {!closingRuns.length ? <div className="p-12 text-center text-gray-400 italic">Aucun cycle de clôture</div> : (
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                        <tr>
                                            <th className="px-4 py-3 text-left">Nom</th>
                                            <th className="px-4 py-3 text-left">Statut</th>
                                            <th className="px-4 py-3 text-left">Date</th>
                                            <th className="px-4 py-3 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {closingRuns.map((cr: any, i: number) => (
                                            <tr key={cr.id ?? i} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 font-medium">{cr.name ?? `Clôture #${i + 1}`}</td>
                                                <td className="px-4 py-3"><Badge>{cr.status ?? '—'}</Badge></td>
                                                <td className="px-4 py-3">{cr.createdAt ?? '—'}</td>
                                                <td className="px-4 py-3 flex justify-center">
                                                    {cr.status !== 'COMPLETED' && (
                                                        <Button size="sm" variant="outline" onClick={() => handleCompleteClosingRun(cr.id)} className="h-7">
                                                            Finaliser
                                                        </Button>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
