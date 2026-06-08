"use client";

import { useEffect, useState } from "react";
import {
    getAccountingInvoices, createAccountingInvoice, validateAccountingInvoice,
    postAccountingInvoice, deleteAccountingInvoice, createInvoiceFromOrder,
    uploadAccountingInvoice, createSaleInvoice, createPurchaseInvoice,
    getBonsCommande, createBonCommande, getBonsLivraison, createBonLivraison,
    getFacturesProforma, createFactureProforma, getFacturesFournisseurs, createFactureFournisseur,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, CheckCircle, Trash2, Upload } from "lucide-react";

export default function AccountingInvoicesPage() {
    const [invoices, setInvoices] = useState<any[]>([]);
    const [bonsCommande, setBonsCommande] = useState<any[]>([]);
    const [bonsLivraison, setBonsLivraison] = useState<any[]>([]);
    const [proformas, setProformas] = useState<any[]>([]);
    const [facturesFourn, setFacturesFourn] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'invoices' | 'bon-commande' | 'livraison' | 'proforma' | 'fournisseur'>('invoices');

    const load = () => {
        setLoading(true);
        Promise.all([
            getAccountingInvoices().catch(() => []),
            getBonsCommande().catch(() => []),
            getBonsLivraison().catch(() => []),
            getFacturesProforma().catch(() => []),
            getFacturesFournisseurs().catch(() => []),
        ]).then(([inv, bc, bl, pf, ff]) => {
            setInvoices(inv); setBonsCommande(bc); setBonsLivraison(bl); setProformas(pf); setFacturesFourn(ff);
        }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleValidate = async (id: string) => { await validateAccountingInvoice(id).catch(console.error); load(); };
    const handlePost = async (id: string) => { await postAccountingInvoice(id).catch(console.error); load(); };
    const handleDelete = async (id: string) => { await deleteAccountingInvoice(id).catch(console.error); load(); };

    const TABS = [
        { key: 'invoices', label: `Factures (${invoices.length})` },
        { key: 'bon-commande', label: `Bons Commande (${bonsCommande.length})` },
        { key: 'livraison', label: `Bons Livraison (${bonsLivraison.length})` },
        { key: 'proforma', label: `Proforma (${proformas.length})` },
        { key: 'fournisseur', label: `Fact. Fournisseur (${facturesFourn.length})` },
    ] as const;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Facturation Comptable</h2>
                    <p className="text-sm text-gray-500">Factures, bons de commande, livraison et fournisseurs</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline"><Upload className="h-4 w-4 mr-1" /> Importer</Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white"><Plus className="h-4 w-4 mr-1" /> Nouvelle facture</Button>
                </div>
            </div>

            <div className="flex gap-2 border-b pb-2 flex-wrap">
                {TABS.map(t => (
                    <button key={t.key} onClick={() => setTab(t.key as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <>
                    {tab === 'invoices' && <InvoiceTable data={invoices} onValidate={handleValidate} onPost={handlePost} onDelete={handleDelete} />}
                    {tab === 'bon-commande' && <SimpleTable data={bonsCommande} columns={['reference', 'client', 'amount', 'status', 'date']} />}
                    {tab === 'livraison' && <SimpleTable data={bonsLivraison} columns={['reference', 'client', 'amount', 'status', 'date']} />}
                    {tab === 'proforma' && <SimpleTable data={proformas} columns={['reference', 'client', 'amount', 'validUntil']} />}
                    {tab === 'fournisseur' && <SimpleTable data={facturesFourn} columns={['reference', 'supplier', 'amount', 'status', 'dueDate']} />}
                </>
            )}
        </div>
    );
}

function InvoiceTable({ data, onValidate, onPost, onDelete }: { data: any[]; onValidate: (id: string) => void; onPost: (id: string) => void; onDelete: (id: string) => void }) {
    if (!data.length) return <div className="bg-white rounded-xl shadow-sm border p-12 text-center text-gray-400 italic">Aucune facture</div>;
    return (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                    <tr>
                        <th className="px-4 py-3 text-left">Numéro</th>
                        <th className="px-4 py-3 text-left">Type</th>
                        <th className="px-4 py-3 text-right">Montant</th>
                        <th className="px-4 py-3 text-left">Statut</th>
                        <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {data.map((inv: any, i: number) => (
                        <tr key={inv.id ?? i} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-mono">{inv.invoiceNumber ?? inv.number ?? '—'}</td>
                            <td className="px-4 py-3"><Badge variant="outline">{inv.type ?? '—'}</Badge></td>
                            <td className="px-4 py-3 text-right font-semibold">{inv.totalAmount?.toLocaleString() ?? '—'}</td>
                            <td className="px-4 py-3"><Badge variant={inv.status === 'POSTED' ? 'default' : 'secondary'}>{inv.status ?? '—'}</Badge></td>
                            <td className="px-4 py-3 flex justify-center gap-1">
                                <Button size="sm" variant="outline" onClick={() => onValidate(inv.id)} className="h-7 text-green-600"><CheckCircle className="h-3 w-3 mr-1" /> Valider</Button>
                                <Button size="sm" variant="outline" onClick={() => onPost(inv.id)} className="h-7">Comptabiliser</Button>
                                <Button size="sm" variant="ghost" onClick={() => onDelete(inv.id)} className="h-7 text-red-500"><Trash2 className="h-3.5 w-3.5" /></Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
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
