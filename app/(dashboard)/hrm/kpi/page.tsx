"use client";

import { useEffect, useState } from "react";
import { getHrmKpis, getEmployees, getLeaves, getPayrolls, getExpenses } from "@/lib/api";
import { TrendingUp, Users, Calendar, DollarSign } from "lucide-react";

export default function HrmKpiPage() {
    const [kpis, setKpis] = useState<any>(null);
    const [employees, setEmployees] = useState<any[]>([]);
    const [leaves, setLeaves] = useState<any[]>([]);
    const [payrolls, setPayrolls] = useState<any[]>([]);
    const [expenses, setExpenses] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            getHrmKpis().catch(() => null),
            getEmployees().catch(() => []),
            getLeaves().catch(() => []),
            getPayrolls().catch(() => []),
            getExpenses().catch(() => []),
        ]).then(([k, e, l, p, ex]) => {
            setKpis(k); setEmployees(e); setLeaves(l); setPayrolls(p); setExpenses(ex);
        }).finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="flex items-center justify-center h-64"><p className="text-muted-foreground">Chargement…</p></div>;

    const totalPayroll = payrolls.reduce((sum: number, p: any) => sum + (p.netSalary ?? 0), 0);
    const totalExpenses = expenses.reduce((sum: number, e: any) => sum + (e.amount ?? 0), 0);
    const pendingLeaves = leaves.filter((l: any) => l.status === 'PENDING').length;

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold tracking-tight text-gray-900">KPI Ressources Humaines</h2>
                <p className="text-sm text-gray-500">Indicateurs clés de performance RH</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <KpiCard icon={Users} label="Effectif total" value={employees.length} sub="employés actifs" color="text-blue-600" bg="bg-blue-50" />
                <KpiCard icon={Calendar} label="Congés en attente" value={pendingLeaves} sub="demandes à traiter" color="text-orange-500" bg="bg-orange-50" />
                <KpiCard icon={DollarSign} label="Masse salariale" value={totalPayroll.toLocaleString()} sub="XAF / période" color="text-green-600" bg="bg-green-50" />
                <KpiCard icon={TrendingUp} label="Notes de frais" value={totalExpenses.toLocaleString()} sub="XAF total" color="text-purple-600" bg="bg-purple-50" />
            </div>

            {kpis && Object.keys(kpis).length > 0 && (
                <div className="bg-white rounded-xl shadow-sm border p-6">
                    <h3 className="font-semibold text-gray-800 mb-4">KPI Détaillés</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {Object.entries(kpis).map(([k, v]) => (
                            <div key={k} className="bg-gray-50 rounded-lg p-3 text-center">
                                <p className="text-xl font-bold text-gray-800">{typeof v === 'number' ? v.toLocaleString() : String(v ?? '—')}</p>
                                <p className="text-xs text-gray-500 capitalize mt-1">{k.replace(/([A-Z])/g, ' $1')}</p>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border p-4">
                    <h3 className="font-semibold text-gray-700 mb-3">Répartition par statut</h3>
                    <div className="space-y-2">
                        {[
                            { label: 'Actifs', count: employees.filter((e: any) => e.active !== false).length, color: 'bg-green-500' },
                            { label: 'Inactifs', count: employees.filter((e: any) => e.active === false).length, color: 'bg-gray-300' },
                        ].map(item => (
                            <div key={item.label} className="flex items-center gap-3">
                                <div className={`h-3 rounded-full ${item.color}`} style={{ width: `${employees.length ? (item.count / employees.length) * 100 : 0}%`, minWidth: '4px', maxWidth: '200px' }} />
                                <span className="text-sm text-gray-600">{item.label}: <strong>{item.count}</strong></span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border p-4">
                    <h3 className="font-semibold text-gray-700 mb-3">Congés par statut</h3>
                    <div className="space-y-2">
                        {[
                            { label: 'En attente', count: leaves.filter((l: any) => l.status === 'PENDING').length, color: 'bg-orange-400' },
                            { label: 'Approuvés', count: leaves.filter((l: any) => l.status === 'APPROVED').length, color: 'bg-green-500' },
                            { label: 'Rejetés', count: leaves.filter((l: any) => l.status === 'REJECTED').length, color: 'bg-red-400' },
                        ].map(item => (
                            <div key={item.label} className="flex items-center gap-3">
                                <div className={`h-3 rounded-full ${item.color}`} style={{ width: `${leaves.length ? (item.count / leaves.length) * 100 : 0}%`, minWidth: '4px', maxWidth: '200px' }} />
                                <span className="text-sm text-gray-600">{item.label}: <strong>{item.count}</strong></span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function KpiCard({ icon: Icon, label, value, sub, color, bg }: { icon: any; label: string; value: string | number; sub: string; color: string; bg: string }) {
    return (
        <div className={`${bg} rounded-xl p-4 border`}>
            <Icon className={`h-6 w-6 ${color} mb-2`} />
            <p className="text-2xl font-bold text-gray-800">{value}</p>
            <p className="text-sm font-medium text-gray-700 mt-0.5">{label}</p>
            <p className="text-xs text-gray-400">{sub}</p>
        </div>
    );
}
