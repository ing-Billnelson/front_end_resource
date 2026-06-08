"use client";

import { useEffect, useState } from "react";
import {
    getObservabilityRuntime, getOutboxEvents, getOutboxSummary,
    getProjections, getProjectionsSummary,
    getSystemAuditsMe, getSystemAuditsOrganization, getSystemAuditsIntegrityCheck,
    searchSystemAudits,
} from "@/lib/api";
import { Badge } from "@/components/ui/badge";
import { Activity, Layers, ShieldCheck, AlertCircle } from "lucide-react";

export default function ObservabilityPage() {
    const [runtime, setRuntime] = useState<any>(null);
    const [outbox, setOutbox] = useState<any[]>([]);
    const [outboxSummary, setOutboxSummary] = useState<any>(null);
    const [projections, setProjections] = useState<any[]>([]);
    const [projectionsSummary, setProjectionsSummary] = useState<any>(null);
    const [systemAudits, setSystemAudits] = useState<any[]>([]);
    const [integrityCheck, setIntegrityCheck] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'runtime' | 'outbox' | 'projections' | 'audit'>('runtime');

    useEffect(() => {
        Promise.all([
            getObservabilityRuntime().catch(() => null),
            getOutboxEvents().catch(() => []),
            getOutboxSummary().catch(() => null),
            getProjections().catch(() => []),
            getProjectionsSummary().catch(() => null),
            getSystemAuditsOrganization().catch(() => []),
            getSystemAuditsIntegrityCheck().catch(() => null),
        ]).then(([rt, ob, obs, pr, prs, sa, ic]) => {
            setRuntime(rt); setOutbox(ob); setOutboxSummary(obs);
            setProjections(pr); setProjectionsSummary(prs);
            setSystemAudits(sa); setIntegrityCheck(ic);
        }).finally(() => setLoading(false));
    }, []);

    const TABS = [
        { key: 'runtime', label: 'Runtime' },
        { key: 'outbox', label: `Outbox (${outbox.length})` },
        { key: 'projections', label: `Projections (${projections.length})` },
        { key: 'audit', label: `Audit Système (${systemAudits.length})` },
    ] as const;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Observabilité & Audit Système</h2>
                <p className="text-sm text-gray-500">Runtime, outbox, projections et audit d'intégrité</p>
            </div>

            {integrityCheck && (
                <div className={`rounded-xl p-4 border flex items-center gap-3 ${integrityCheck.healthy ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'}`}>
                    {integrityCheck.healthy ? <ShieldCheck className="h-5 w-5 text-green-600" /> : <AlertCircle className="h-5 w-5 text-red-500" />}
                    <div>
                        <p className="font-medium">{integrityCheck.healthy ? 'Intégrité système OK' : 'Problème d\'intégrité détecté'}</p>
                        <p className="text-xs text-gray-500">{integrityCheck.message ?? '—'}</p>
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
                    {tab === 'runtime' && (
                        <div className="bg-white rounded-xl shadow-sm border p-6">
                            <div className="flex items-center gap-2 mb-4">
                                <Activity className="h-5 w-5 text-green-500" />
                                <h3 className="font-semibold">État Runtime</h3>
                            </div>
                            {!runtime ? <p className="text-gray-400 italic">Aucune donnée runtime</p> : (
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                    {Object.entries(runtime).slice(0, 9).map(([k, v]) => (
                                        <div key={k} className="bg-gray-50 rounded-lg p-3">
                                            <p className="text-xs text-gray-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}</p>
                                            <p className="font-semibold mt-1">{typeof v === 'boolean' ? (v ? '✅' : '❌') : String(v ?? '—')}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {tab === 'outbox' && (
                        <div className="space-y-4">
                            {outboxSummary && (
                                <div className="grid grid-cols-3 gap-4">
                                    {Object.entries(outboxSummary).slice(0, 3).map(([k, v]) => (
                                        <div key={k} className="bg-white rounded-xl p-4 shadow-sm border text-center">
                                            <p className="text-xl font-bold">{String(v ?? '—')}</p>
                                            <p className="text-xs text-gray-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                            <DataTable data={outbox} columns={['eventType', 'aggregateId', 'status', 'createdAt']} />
                        </div>
                    )}

                    {tab === 'projections' && (
                        <div className="space-y-4">
                            {projectionsSummary && (
                                <div className="grid grid-cols-3 gap-4">
                                    {Object.entries(projectionsSummary).slice(0, 3).map(([k, v]) => (
                                        <div key={k} className="bg-white rounded-xl p-4 shadow-sm border text-center">
                                            <p className="text-xl font-bold">{String(v ?? '—')}</p>
                                            <p className="text-xs text-gray-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}</p>
                                        </div>
                                    ))}
                                </div>
                            )}
                            <DataTable data={projections} columns={['name', 'status', 'position', 'lastUpdated']} />
                        </div>
                    )}

                    {tab === 'audit' && <DataTable data={systemAudits} columns={['action', 'entityType', 'userId', 'createdAt']} />}
                </>
            )}
        </div>
    );
}

function DataTable({ data, columns }: { data: any[]; columns: string[] }) {
    if (!data.length) return <div className="bg-white rounded-xl shadow-sm border p-12 text-center text-gray-400 italic">Aucune donnée</div>;
    return (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                    <tr>{columns.map(c => <th key={c} className="px-4 py-3 text-left">{c}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {data.slice(0, 50).map((row: any, i: number) => (
                        <tr key={i} className="hover:bg-gray-50">
                            {columns.map(c => <td key={c} className="px-4 py-3 max-w-xs truncate">{String(row[c] ?? '—')}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
