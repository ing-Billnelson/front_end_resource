"use client";

import { useEffect, useState } from "react";
import {
    getAccountingBalance, getAccountingBilan, getAccountingCompteResultat,
    getAccountingGrandLivre, getOpenReceivables, getOpenPayables,
    syncElasticsearch,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { FileBarChart, RefreshCw, Download } from "lucide-react";

type ReportKey = 'balance' | 'bilan' | 'resultat' | 'grand-livre' | 'receivables' | 'payables';

export default function AccountingReportsPage() {
    const [activeReport, setActiveReport] = useState<ReportKey>('balance');
    const [reportData, setReportData] = useState<any>(null);
    const [loading, setLoading] = useState(false);

    const reports: { key: ReportKey; label: string; fetch: () => Promise<any> }[] = [
        { key: 'balance', label: 'Balance', fetch: getAccountingBalance },
        { key: 'bilan', label: 'Bilan', fetch: getAccountingBilan },
        { key: 'resultat', label: 'Compte de Résultat', fetch: getAccountingCompteResultat },
        { key: 'grand-livre', label: 'Grand Livre', fetch: getAccountingGrandLivre },
        { key: 'receivables', label: 'Créances Ouvertes', fetch: getOpenReceivables },
        { key: 'payables', label: 'Dettes Ouvertes', fetch: getOpenPayables },
    ];

    const loadReport = async (key: ReportKey) => {
        setActiveReport(key);
        setLoading(true);
        const report = reports.find(r => r.key === key);
        if (report) {
            const data = await report.fetch().catch(() => null);
            setReportData(data);
        }
        setLoading(false);
    };

    useEffect(() => { loadReport('balance'); }, []);

    const handleSync = async () => { await syncElasticsearch().catch(console.error); };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Rapports Financiers</h2>
                    <p className="text-sm text-gray-500">Balance, bilan, compte de résultat, grand livre</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleSync}>
                        <RefreshCw className="h-4 w-4 mr-1" /> Sync Elasticsearch
                    </Button>
                    <Button size="sm" variant="outline">
                        <Download className="h-4 w-4 mr-1" /> Exporter PDF
                    </Button>
                </div>
            </div>

            <div className="flex gap-2 flex-wrap border-b pb-2">
                {reports.map(r => (
                    <button key={r.key} onClick={() => loadReport(r.key)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${activeReport === r.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {r.label}
                    </button>
                ))}
            </div>

            <div className="bg-white rounded-xl shadow-sm border">
                {loading ? (
                    <div className="p-16 text-center text-gray-400">Chargement du rapport…</div>
                ) : !reportData ? (
                    <div className="p-16 text-center">
                        <FileBarChart className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-400 italic">Aucune donnée pour ce rapport</p>
                        <p className="text-xs text-gray-300 mt-1">Assurez-vous que des écritures sont validées</p>
                    </div>
                ) : (
                    <div className="p-6">
                        <h3 className="font-semibold text-lg mb-4 text-gray-800">{reports.find(r => r.key === activeReport)?.label}</h3>
                        <ReportViewer data={reportData} />
                    </div>
                )}
            </div>
        </div>
    );
}

function ReportViewer({ data }: { data: any }) {
    if (Array.isArray(data)) {
        return (
            <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                    <tr>
                        {Object.keys(data[0] ?? {}).map(k => <th key={k} className="px-4 py-3 text-left">{k}</th>)}
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {data.map((row: any, i: number) => (
                        <tr key={i} className="hover:bg-gray-50">
                            {Object.values(row).map((v: any, j: number) => (
                                <td key={j} className="px-4 py-3">{typeof v === 'number' ? v.toLocaleString() : String(v ?? '—')}</td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        );
    }

    return (
        <div className="space-y-2">
            {Object.entries(data).map(([k, v]) => (
                <div key={k} className="flex justify-between py-2 border-b last:border-0 text-sm">
                    <span className="text-gray-600 font-medium capitalize">{k.replace(/([A-Z])/g, ' $1')}</span>
                    <span className="font-semibold">{typeof v === 'number' ? v.toLocaleString() : String(v ?? '—')}</span>
                </div>
            ))}
        </div>
    );
}
