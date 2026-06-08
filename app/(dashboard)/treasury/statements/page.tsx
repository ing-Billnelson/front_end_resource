"use client";

import { useEffect, useState } from "react";
import {
    getTreasuryStatements, createTreasuryStatement, importTreasuryStatement,
    getStatementLines, getStatementLinesByStatement,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Upload, Eye } from "lucide-react";

export default function TreasuryStatementsPage() {
    const [statements, setStatements] = useState<any[]>([]);
    const [lines, setLines] = useState<any[]>([]);
    const [selected, setSelected] = useState<any | null>(null);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        Promise.all([
            getTreasuryStatements().catch(() => []),
            getStatementLines().catch(() => []),
        ]).then(([s, l]) => { setStatements(s); setLines(l); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleViewLines = async (stmt: any) => {
        setSelected(stmt);
        const l = await getStatementLinesByStatement(stmt.id).catch(() => []);
        setLines(l);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Relevés Bancaires</h2>
                    <p className="text-sm text-gray-500">{statements.length} relevé{statements.length !== 1 ? 's' : ''}</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline"><Upload className="h-4 w-4 mr-1" /> Importer</Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white"><Plus className="h-4 w-4 mr-1" /> Nouveau relevé</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm">Relevés</div>
                    {loading ? <div className="p-12 text-center text-gray-400">Chargement…</div> : !statements.length ? (
                        <div className="p-12 text-center text-gray-400 italic">Aucun relevé bancaire</div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Référence</th>
                                    <th className="px-4 py-3 text-left">Compte</th>
                                    <th className="px-4 py-3 text-left">Période</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {statements.map((s: any, i: number) => (
                                    <tr key={s.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-mono text-xs">{s.reference ?? `REL-${i + 1}`}</td>
                                        <td className="px-4 py-3">{s.bankAccount ?? s.accountNumber ?? '—'}</td>
                                        <td className="px-4 py-3">{s.startDate ?? '—'} → {s.endDate ?? '—'}</td>
                                        <td className="px-4 py-3 flex justify-center">
                                            <Button size="sm" variant="outline" onClick={() => handleViewLines(s)} className="h-7">
                                                <Eye className="h-3 w-3 mr-1" /> Lignes
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm">
                        {selected ? `Lignes — ${selected.reference ?? 'Relevé'}` : 'Toutes les lignes'}
                        <Badge className="ml-2" variant="secondary">{lines.length}</Badge>
                    </div>
                    {!lines.length ? <div className="p-12 text-center text-gray-400 italic">Aucune ligne</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Date</th>
                                    <th className="px-4 py-3 text-left">Libellé</th>
                                    <th className="px-4 py-3 text-right">Montant</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {lines.map((l: any, i: number) => (
                                    <tr key={l.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3">{l.valueDate ?? l.date ?? '—'}</td>
                                        <td className="px-4 py-3 truncate max-w-xs">{l.label ?? l.description ?? '—'}</td>
                                        <td className={`px-4 py-3 text-right font-semibold ${(l.amount ?? 0) >= 0 ? 'text-green-600' : 'text-red-500'}`}>
                                            {l.amount?.toLocaleString() ?? '—'}
                                        </td>
                                        <td className="px-4 py-3"><Badge variant="outline">{l.status ?? '—'}</Badge></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </div>
        </div>
    );
}
