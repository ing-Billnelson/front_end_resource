"use client";

import { useEffect, useState } from "react";
import {
    getAccountingDashboard, getAccountingEntries, getNonValidatedEntries,
    getAccountingAccounts, getAccountingJournals, getClosingRuns,
    getAccountingNotifications, getAccountingReferenceData,
    getOpenReceivables, getOpenPayables,
} from "@/lib/api";
import { LayoutDashboard, FileText, BookOpen, AlertCircle, TrendingUp, TrendingDown, Bell } from "lucide-react";

export default function AccountingDashboardPage() {
    const [dashboard, setDashboard] = useState<any>(null);
    const [nonValidated, setNonValidated] = useState<any[]>([]);
    const [journals, setJournals] = useState<any[]>([]);
    const [closingRuns, setClosingRuns] = useState<any[]>([]);
    const [notifications, setNotifications] = useState<any[]>([]);
    const [receivables, setReceivables] = useState<any[]>([]);
    const [payables, setPayables] = useState<any[]>([]);
    const [refData, setRefData] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            getAccountingDashboard().catch(() => null),
            getNonValidatedEntries().catch(() => []),
            getAccountingJournals().catch(() => []),
            getClosingRuns().catch(() => []),
            getAccountingNotifications().catch(() => []),
            getOpenReceivables().catch(() => []),
            getOpenPayables().catch(() => []),
            getAccountingReferenceData().catch(() => null),
        ]).then(([dash, nonVal, jrns, runs, notifs, recv, payb, ref]) => {
            setDashboard(dash);
            setNonValidated(nonVal);
            setJournals(jrns);
            setClosingRuns(runs);
            setNotifications(notifs);
            setReceivables(recv);
            setPayables(payb);
            setRefData(ref);
        }).finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex items-center justify-center h-64"><p className="text-muted-foreground">Chargement…</p></div>;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Tableau de bord Comptabilité</h2>
                <p className="text-sm text-gray-500">Vue d'ensemble de la comptabilité</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={AlertCircle} label="Écritures non validées" value={nonValidated.length} color="text-orange-500" />
                <StatCard icon={BookOpen} label="Journaux actifs" value={journals.length} color="text-blue-500" />
                <StatCard icon={TrendingUp} label="Créances ouvertes" value={receivables.length} color="text-green-600" />
                <StatCard icon={TrendingDown} label="Dettes ouvertes" value={payables.length} color="text-red-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Section title="Clôtures en cours" icon={FileText}>
                    {closingRuns.length === 0 ? <Empty /> : closingRuns.slice(0, 5).map((r: any, i: number) => (
                        <Row key={i} label={r.name ?? `Clôture #${i + 1}`} value={r.status ?? '—'} />
                    ))}
                </Section>

                <Section title="Notifications comptables" icon={Bell}>
                    {notifications.length === 0 ? <Empty /> : notifications.slice(0, 5).map((n: any, i: number) => (
                        <Row key={i} label={n.message ?? `Notification #${i + 1}`} value={n.type ?? '—'} />
                    ))}
                </Section>

                <Section title="Journaux" icon={BookOpen}>
                    {journals.length === 0 ? <Empty /> : journals.slice(0, 5).map((j: any, i: number) => (
                        <Row key={i} label={j.name ?? j.code ?? `Journal #${i + 1}`} value={j.type ?? '—'} />
                    ))}
                </Section>

                <Section title="Données de référence" icon={LayoutDashboard}>
                    {refData ? (
                        <div className="text-sm text-gray-600 space-y-1">
                            <p>Organisation : <span className="font-medium">{refData.organizationName ?? '—'}</span></p>
                            <p>Devise : <span className="font-medium">{refData.currency ?? '—'}</span></p>
                            <p>Exercice courant : <span className="font-medium">{refData.currentFiscalYear ?? '—'}</span></p>
                        </div>
                    ) : <Empty />}
                </Section>
            </div>
        </div>
    );
}

function StatCard({ icon: Icon, label, value, color }: { icon: any; label: string; value: number; color: string }) {
    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border">
            <div className="flex items-center gap-3">
                <Icon className={`h-8 w-8 ${color}`} />
                <div>
                    <p className="text-2xl font-bold">{value}</p>
                    <p className="text-xs text-gray-500">{label}</p>
                </div>
            </div>
        </div>
    );
}

function Section({ title, icon: Icon, children }: { title: string; icon: any; children: React.ReactNode }) {
    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border">
            <div className="flex items-center gap-2 mb-3 border-b pb-2">
                <Icon className="h-4 w-4 text-blue-600" />
                <h3 className="font-semibold text-gray-800">{title}</h3>
            </div>
            <div className="space-y-2">{children}</div>
        </div>
    );
}

function Row({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex items-center justify-between text-sm py-1 border-b last:border-0">
            <span className="text-gray-700 truncate">{label}</span>
            <span className="text-gray-500 text-xs ml-2">{value}</span>
        </div>
    );
}

function Empty() {
    return <p className="text-sm text-gray-400 italic">Aucune donnée</p>;
}
