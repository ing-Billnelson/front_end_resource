"use client";

import { useEffect, useState } from "react";
import {
    getCashierDashboardStats, getCashierSessions, getCashierBills,
    getCashierMovements, getCashierRecentTransactions,
} from "@/lib/api";
import { CreditCard, Receipt, ArrowRightLeft, TrendingUp } from "lucide-react";

export default function CashierDashboardPage() {
    const [stats, setStats] = useState<any>(null);
    const [sessions, setSessions] = useState<any[]>([]);
    const [bills, setBills] = useState<any[]>([]);
    const [movements, setMovements] = useState<any[]>([]);
    const [recentTx, setRecentTx] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            getCashierDashboardStats().catch(() => null),
            getCashierSessions().catch(() => []),
            getCashierBills().catch(() => []),
            getCashierMovements().catch(() => []),
            getCashierRecentTransactions().catch(() => []),
        ]).then(([s, ses, b, m, tx]) => {
            setStats(s); setSessions(ses); setBills(b); setMovements(m); setRecentTx(tx);
        }).finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex items-center justify-center h-64"><p className="text-muted-foreground">Chargement…</p></div>;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">Tableau de bord Caisse</h2>
                <p className="text-sm text-gray-500">Vue d'ensemble des opérations de caisse</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <StatCard icon={CreditCard} label="Sessions actives" value={sessions.filter((s: any) => s.status === 'OPEN').length} color="text-blue-600" />
                <StatCard icon={Receipt} label="Factures du jour" value={bills.length} color="text-green-600" />
                <StatCard icon={ArrowRightLeft} label="Mouvements" value={movements.length} color="text-purple-600" />
                <StatCard icon={TrendingUp} label="Transactions récentes" value={recentTx.length} color="text-orange-500" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Section title="Sessions de caisse" count={sessions.length}>
                    {sessions.slice(0, 5).map((s: any, i: number) => (
                        <Row key={i} label={s.sessionId ?? s.reference ?? `Session #${i + 1}`} value={s.status ?? '—'} highlight={s.status === 'OPEN'} />
                    ))}
                </Section>

                <Section title="Dernières factures" count={bills.length}>
                    {bills.slice(0, 5).map((b: any, i: number) => (
                        <Row key={i} label={b.billNumber ?? b.reference ?? `Facture #${i + 1}`} value={`${b.totalAmount?.toLocaleString() ?? '—'} XAF`} />
                    ))}
                </Section>

                <Section title="Mouvements récents" count={movements.length}>
                    {movements.slice(0, 5).map((m: any, i: number) => (
                        <Row key={i} label={m.type ?? `Mouvement #${i + 1}`} value={m.amount?.toLocaleString() ?? '—'} />
                    ))}
                </Section>

                <Section title="Statistiques" count={0}>
                    {stats ? Object.entries(stats).slice(0, 6).map(([k, v]) => (
                        <Row key={k} label={k} value={String(v ?? '—')} />
                    )) : <p className="text-sm text-gray-400 italic">Aucune statistique</p>}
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

function Section({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
    return (
        <div className="bg-white rounded-xl p-4 shadow-sm border">
            <div className="flex items-center justify-between mb-3 border-b pb-2">
                <h3 className="font-semibold text-gray-800">{title}</h3>
                <span className="text-xs text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">{count}</span>
            </div>
            <div className="space-y-2">{children || <p className="text-sm text-gray-400 italic">Aucune donnée</p>}</div>
        </div>
    );
}

function Row({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
    return (
        <div className="flex items-center justify-between text-sm py-1 border-b last:border-0">
            <span className="text-gray-700 truncate">{label}</span>
            <span className={`text-xs ml-2 px-1.5 py-0.5 rounded ${highlight ? 'bg-green-100 text-green-700 font-medium' : 'text-gray-500'}`}>{value}</span>
        </div>
    );
}
