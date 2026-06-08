"use client";

import { useEffect, useState } from "react";
import {
    getAccountingEntries, createAccountingEntry, validateAccountingEntry,
    cancelAccountingEntry, getDraftEntries, createDraftEntry, postDraftEntry,
    validateBrouillard, rejectBrouillard, getNonValidatedEntries,
    generateAccountingEntry, createLettering, getLetterings,
    createPointing, getPointings,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Plus, FileText } from "lucide-react";

export default function AccountingEntriesPage() {
    const [entries, setEntries] = useState<any[]>([]);
    const [drafts, setDrafts] = useState<any[]>([]);
    const [nonValidated, setNonValidated] = useState<any[]>([]);
    const [letterings, setLetterings] = useState<any[]>([]);
    const [pointings, setPointings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'entries' | 'drafts' | 'non-validated' | 'letterings'>('entries');

    const load = () => {
        setLoading(true);
        Promise.all([
            getAccountingEntries().catch(() => []),
            getDraftEntries().catch(() => []),
            getNonValidatedEntries().catch(() => []),
            getLetterings().catch(() => []),
            getPointings().catch(() => []),
        ]).then(([e, d, nv, l, p]) => {
            setEntries(e); setDrafts(d); setNonValidated(nv); setLetterings(l); setPointings(p);
        }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleValidate = async (id: string) => {
        await validateAccountingEntry(id).catch(console.error);
        load();
    };

    const handleCancel = async (id: string) => {
        await cancelAccountingEntry(id).catch(console.error);
        load();
    };

    const handlePostDraft = async (id: string) => {
        await postDraftEntry(id).catch(console.error);
        load();
    };

    const handleValidateBrouillard = async (id: string) => {
        await validateBrouillard(id).catch(console.error);
        load();
    };

    const handleRejectBrouillard = async (id: string) => {
        await rejectBrouillard(id).catch(console.error);
        load();
    };

    const TABS = [
        { key: 'entries', label: `Écritures (${entries.length})` },
        { key: 'drafts', label: `Brouillons (${drafts.length})` },
        { key: 'non-validated', label: `Non validées (${nonValidated.length})` },
        { key: 'letterings', label: `Lettrage (${letterings.length})` },
    ] as const;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Écritures Comptables</h2>
                    <p className="text-sm text-gray-500">Gestion des écritures, brouillons et lettrage</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouvelle écriture
                </Button>
            </div>

            <div className="flex gap-2 border-b pb-2">
                {TABS.map(t => (
                    <button key={t.key} onClick={() => setTab(t.key as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            {loading ? (
                <div className="text-center py-12 text-gray-400">Chargement…</div>
            ) : (
                <>
                    {tab === 'entries' && <EntryTable data={entries} onValidate={handleValidate} onCancel={handleCancel} />}
                    {tab === 'drafts' && <DraftTable data={drafts} onPost={handlePostDraft} onValidate={handleValidateBrouillard} onReject={handleRejectBrouillard} />}
                    {tab === 'non-validated' && <EntryTable data={nonValidated} onValidate={handleValidate} onCancel={handleCancel} />}
                    {tab === 'letterings' && <SimpleTable data={letterings} columns={['reference', 'amount', 'status']} />}
                </>
            )}
        </div>
    );
}

function EntryTable({ data, onValidate, onCancel }: { data: any[]; onValidate: (id: string) => void; onCancel: (id: string) => void }) {
    if (!data.length) return <Empty />;
    return (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                    <tr>
                        <th className="px-4 py-3 text-left">Référence</th>
                        <th className="px-4 py-3 text-left">Journal</th>
                        <th className="px-4 py-3 text-left">Date</th>
                        <th className="px-4 py-3 text-right">Montant</th>
                        <th className="px-4 py-3 text-left">Statut</th>
                        <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {data.map((e: any, i: number) => (
                        <tr key={e.id ?? i} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-mono text-xs">{e.reference ?? e.entryNumber ?? '—'}</td>
                            <td className="px-4 py-3">{e.journalCode ?? e.journal?.code ?? '—'}</td>
                            <td className="px-4 py-3">{e.date ?? e.entryDate ?? '—'}</td>
                            <td className="px-4 py-3 text-right font-semibold">{e.amount?.toLocaleString() ?? '—'}</td>
                            <td className="px-4 py-3">
                                <Badge variant={e.status === 'VALIDATED' ? 'default' : 'secondary'}>{e.status ?? '—'}</Badge>
                            </td>
                            <td className="px-4 py-3 flex justify-center gap-1">
                                {e.status !== 'VALIDATED' && (
                                    <Button size="sm" variant="outline" onClick={() => onValidate(e.id)} className="h-7 text-green-600 border-green-300">
                                        <CheckCircle className="h-3 w-3 mr-1" /> Valider
                                    </Button>
                                )}
                                <Button size="sm" variant="outline" onClick={() => onCancel(e.id)} className="h-7 text-red-500 border-red-300">
                                    <XCircle className="h-3 w-3 mr-1" /> Annuler
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function DraftTable({ data, onPost, onValidate, onReject }: { data: any[]; onPost: (id: string) => void; onValidate: (id: string) => void; onReject: (id: string) => void }) {
    if (!data.length) return <Empty />;
    return (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                    <tr>
                        <th className="px-4 py-3 text-left">Référence</th>
                        <th className="px-4 py-3 text-left">Date</th>
                        <th className="px-4 py-3 text-right">Montant</th>
                        <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {data.map((d: any, i: number) => (
                        <tr key={d.id ?? i} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-mono text-xs">{d.reference ?? `Brouillon #${i + 1}`}</td>
                            <td className="px-4 py-3">{d.date ?? '—'}</td>
                            <td className="px-4 py-3 text-right">{d.amount?.toLocaleString() ?? '—'}</td>
                            <td className="px-4 py-3 flex justify-center gap-1">
                                <Button size="sm" variant="outline" onClick={() => onPost(d.id)} className="h-7">Comptabiliser</Button>
                                <Button size="sm" variant="outline" onClick={() => onValidate(d.id)} className="h-7 text-green-600">Valider</Button>
                                <Button size="sm" variant="outline" onClick={() => onReject(d.id)} className="h-7 text-red-500">Rejeter</Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function SimpleTable({ data, columns }: { data: any[]; columns: string[] }) {
    if (!data.length) return <Empty />;
    return (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                    <tr>{columns.map(c => <th key={c} className="px-4 py-3 text-left">{c}</th>)}</tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {data.map((row: any, i: number) => (
                        <tr key={i} className="hover:bg-gray-50">
                            {columns.map(c => <td key={c} className="px-4 py-3">{String(row[c] ?? '—')}</td>)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function Empty() {
    return <div className="bg-white rounded-xl shadow-sm border p-12 text-center text-gray-400 italic">Aucune donnée</div>;
}
