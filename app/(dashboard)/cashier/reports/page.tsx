"use client";

import { useEffect, useState } from "react";
import { getCashierSessions, getXReport, getZReport, getSessionReport } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { FileBarChart } from "lucide-react";

export default function CashierReportsPage() {
    const [sessions, setSessions] = useState<any[]>([]);
    const [report, setReport] = useState<any>(null);
    const [reportType, setReportType] = useState<'x' | 'z' | 'session'>('x');
    const [loading, setLoading] = useState(true);
    const [reportLoading, setReportLoading] = useState(false);

    useEffect(() => {
        getCashierSessions().catch(() => []).then(setSessions).finally(() => setLoading(false));
    }, []);

    const handleLoadReport = async (sessionId: string) => {
        setReportLoading(true);
        let data = null;
        if (reportType === 'x') data = await getXReport(sessionId).catch(() => null);
        else if (reportType === 'z') data = await getZReport(sessionId).catch(() => null);
        else data = await getSessionReport(sessionId).catch(() => null);
        setReport(data);
        setReportLoading(false);
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Rapports de Caisse</h2>
                <p className="text-sm text-gray-500">Rapports X, Z et par session</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(['x', 'z', 'session'] as const).map(type => (
                    <button key={type} onClick={() => setReportType(type)}
                        className={`p-4 rounded-xl border text-left transition-all ${reportType === type ? 'bg-blue-600 text-white border-blue-600 shadow-md' : 'bg-white hover:border-blue-300'}`}>
                        <FileBarChart className={`h-6 w-6 mb-2 ${reportType === type ? 'text-white' : 'text-blue-500'}`} />
                        <p className="font-semibold">Rapport {type.toUpperCase()}</p>
                        <p className={`text-xs mt-1 ${reportType === type ? 'text-blue-100' : 'text-gray-500'}`}>
                            {type === 'x' ? 'État en cours de session' : type === 'z' ? 'Clôture de session' : 'Rapport complet de session'}
                        </p>
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border">
                <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm">Sélectionner une session</div>
                {loading ? <div className="p-12 text-center text-gray-400">Chargement…</div> : !sessions.length ? (
                    <div className="p-12 text-center text-gray-400 italic">Aucune session disponible</div>
                ) : (
                    <div className="p-4 space-y-2">
                        {sessions.map((s: any, i: number) => (
                            <div key={s.id ?? i} className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50">
                                <div>
                                    <p className="font-medium text-sm">{s.sessionId ?? `Session #${i + 1}`}</p>
                                    <p className="text-xs text-gray-500">{s.openedAt ?? '—'} — {s.cashierName ?? '—'}</p>
                                </div>
                                <Button size="sm" variant="outline" onClick={() => handleLoadReport(s.id)} className="h-7">
                                    <FileBarChart className="h-3 w-3 mr-1" /> Voir rapport
                                </Button>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {report && (
                <div className="bg-white rounded-xl shadow-sm border p-6">
                    <h3 className="font-semibold text-lg mb-4">Rapport {reportType.toUpperCase()}</h3>
                    {reportLoading ? <div className="text-center py-8 text-gray-400">Chargement du rapport…</div> : (
                        <div className="space-y-2">
                            {Object.entries(report).map(([k, v]) => (
                                <div key={k} className="flex justify-between py-2 border-b last:border-0 text-sm">
                                    <span className="text-gray-600 capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                                    <span className="font-semibold">{typeof v === 'number' ? v.toLocaleString() : String(v ?? '—')}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
