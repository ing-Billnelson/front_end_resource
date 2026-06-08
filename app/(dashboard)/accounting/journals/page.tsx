"use client";

import { useEffect, useState } from "react";
import {
    getAccountingJournals, createAccountingJournal, updateAccountingJournal, deleteAccountingJournal,
    getAccountingOperations, createAccountingOperation,
    getCashRegisterPostings, createCashRegisterPosting,
    getBankStatementPostings, createBankStatementPosting,
    getStockMovementPostings, createStockMovementPosting,
    getBankReconciliations, createBankReconciliation,
    getInvoiceAccountings, getInvoiceUploads,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, BookOpen } from "lucide-react";

export default function AccountingJournalsPage() {
    const [journals, setJournals] = useState<any[]>([]);
    const [operations, setOperations] = useState<any[]>([]);
    const [cashPostings, setCashPostings] = useState<any[]>([]);
    const [bankPostings, setBankPostings] = useState<any[]>([]);
    const [stockPostings, setStockPostings] = useState<any[]>([]);
    const [reconciliations, setReconciliations] = useState<any[]>([]);
    const [invoiceAccountings, setInvoiceAccountings] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'journals' | 'operations' | 'postings' | 'invoices'>('journals');

    const load = () => {
        setLoading(true);
        Promise.all([
            getAccountingJournals().catch(() => []),
            getAccountingOperations().catch(() => []),
            getCashRegisterPostings().catch(() => []),
            getBankStatementPostings().catch(() => []),
            getStockMovementPostings().catch(() => []),
            getBankReconciliations().catch(() => []),
            getInvoiceAccountings().catch(() => []),
            getInvoiceUploads().catch(() => []),
        ]).then(([j, op, cp, bp, sp, rec, ia]) => {
            setJournals(j); setOperations(op); setCashPostings(cp); setBankPostings(bp);
            setStockPostings(sp); setReconciliations(rec); setInvoiceAccountings(ia);
        }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleDeleteJournal = async (id: string) => {
        await deleteAccountingJournal(id).catch(console.error);
        load();
    };

    const TABS = [
        { key: 'journals', label: `Journaux (${journals.length})` },
        { key: 'operations', label: `Opérations (${operations.length})` },
        { key: 'postings', label: `Postings (${cashPostings.length + bankPostings.length + stockPostings.length})` },
        { key: 'invoices', label: `Fact. Comptables (${invoiceAccountings.length})` },
    ] as const;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Journaux Comptables</h2>
                    <p className="text-sm text-gray-500">Journaux, opérations et postings spécialisés</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouveau journal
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

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <>
                    {tab === 'journals' && (
                        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                            {!journals.length ? <div className="p-12 text-center text-gray-400 italic">Aucun journal</div> : (
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                        <tr>
                                            <th className="px-4 py-3 text-left">Code</th>
                                            <th className="px-4 py-3 text-left">Nom</th>
                                            <th className="px-4 py-3 text-left">Type</th>
                                            <th className="px-4 py-3 text-center">Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {journals.map((j: any, i: number) => (
                                            <tr key={j.id ?? i} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 font-mono font-bold">{j.code ?? '—'}</td>
                                                <td className="px-4 py-3">{j.name ?? j.label ?? '—'}</td>
                                                <td className="px-4 py-3"><Badge variant="outline">{j.type ?? '—'}</Badge></td>
                                                <td className="px-4 py-3 flex justify-center">
                                                    <Button size="sm" variant="ghost" onClick={() => handleDeleteJournal(j.id)} className="text-red-500 h-7">
                                                        <Trash2 className="h-3.5 w-3.5" />
                                                    </Button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}

                    {tab === 'operations' && <SimpleTable data={operations} columns={['reference', 'description', 'amount', 'date']} />}

                    {tab === 'postings' && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <PostingCard title="Postings Caisse" data={cashPostings} />
                            <PostingCard title="Postings Banque" data={bankPostings} />
                            <PostingCard title="Postings Stock" data={stockPostings} />
                            <div className="md:col-span-3">
                                <h3 className="font-semibold text-gray-700 mb-2">Rapprochements bancaires</h3>
                                <SimpleTable data={reconciliations} columns={['reference', 'bankAccount', 'status', 'date']} />
                            </div>
                        </div>
                    )}

                    {tab === 'invoices' && <SimpleTable data={invoiceAccountings} columns={['invoiceNumber', 'type', 'amount', 'status']} />}
                </>
            )}
        </div>
    );
}

function PostingCard({ title, data }: { title: string; data: any[] }) {
    return (
        <div className="bg-white rounded-xl shadow-sm border p-4">
            <div className="flex items-center gap-2 mb-3">
                <BookOpen className="h-4 w-4 text-blue-500" />
                <h3 className="font-semibold text-sm">{title}</h3>
                <Badge variant="secondary" className="ml-auto">{data.length}</Badge>
            </div>
            {data.length === 0 ? <p className="text-xs text-gray-400 italic">Aucun posting</p> : (
                <div className="space-y-1">
                    {data.slice(0, 3).map((p: any, i: number) => (
                        <div key={i} className="text-xs text-gray-600 flex justify-between">
                            <span>{p.reference ?? `#${i + 1}`}</span>
                            <span>{p.amount?.toLocaleString() ?? '—'}</span>
                        </div>
                    ))}
                    {data.length > 3 && <p className="text-xs text-gray-400">+{data.length - 3} de plus</p>}
                </div>
            )}
        </div>
    );
}

function SimpleTable({ data, columns }: { data: any[]; columns: string[] }) {
    if (!data.length) return <div className="bg-white rounded-xl shadow-sm border p-12 text-center text-gray-400 italic">Aucune donnée</div>;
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
