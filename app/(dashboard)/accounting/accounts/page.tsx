"use client";

import { useEffect, useState } from "react";
import {
    getAccountingAccounts, createAccountingAccount, updateAccountingAccount,
    deleteAccountingAccount, generateAccountingAccounts, searchAccountingAccounts,
    getAccountsByType, getPlanComptable, createPlanComptableAccount, initOhadaPlan,
    getAccountingTaxes, createAccountingTax,
    getAccountingCurrencies, createAccountingCurrency,
    getExchangeRates, createExchangeRate,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, Plus, RefreshCw, Trash2 } from "lucide-react";

export default function AccountingAccountsPage() {
    const [accounts, setAccounts] = useState<any[]>([]);
    const [planComptable, setPlanComptable] = useState<any[]>([]);
    const [taxes, setTaxes] = useState<any[]>([]);
    const [currencies, setCurrencies] = useState<any[]>([]);
    const [exchangeRates, setExchangeRates] = useState<any[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'accounts' | 'plan' | 'taxes' | 'currencies'>('accounts');

    const load = () => {
        setLoading(true);
        Promise.all([
            getAccountingAccounts().catch(() => []),
            getPlanComptable().catch(() => []),
            getAccountingTaxes().catch(() => []),
            getAccountingCurrencies().catch(() => []),
            getExchangeRates().catch(() => []),
        ]).then(([acc, plan, tax, cur, ex]) => {
            setAccounts(acc); setPlanComptable(plan); setTaxes(tax); setCurrencies(cur); setExchangeRates(ex);
        }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleSearch = async () => {
        if (!search) return load();
        const results = await searchAccountingAccounts(search).catch(() => []);
        setAccounts(results);
    };

    const handleInitOhada = async () => {
        await initOhadaPlan().catch(console.error);
        load();
    };

    const handleDelete = async (id: string) => {
        await deleteAccountingAccount(id).catch(console.error);
        load();
    };

    const TABS = [
        { key: 'accounts', label: `Comptes (${accounts.length})` },
        { key: 'plan', label: `Plan Comptable (${planComptable.length})` },
        { key: 'taxes', label: `Taxes (${taxes.length})` },
        { key: 'currencies', label: `Devises (${currencies.length})` },
    ] as const;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Plan Comptable</h2>
                    <p className="text-sm text-gray-500">Comptes, taxes, devises et taux de change</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleInitOhada}>
                        <RefreshCw className="h-4 w-4 mr-1" /> Init OHADA
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        <Plus className="h-4 w-4 mr-1" /> Nouveau compte
                    </Button>
                </div>
            </div>

            <div className="flex gap-2 border-b pb-2">
                {TABS.map(t => (
                    <button key={t.key} onClick={() => setTab(t.key as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            {tab === 'accounts' && (
                <div className="flex gap-2 mb-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                        <Input
                            value={search}
                            onChange={e => {
                                const v = e.target.value
                                setSearch(v)
                                if (!v.trim()) load()
                            }}
                            onKeyDown={e => e.key === 'Enter' && handleSearch()}
                            placeholder="Rechercher un compte…"
                            className="pl-9 h-9"
                        />
                    </div>
                    <Button size="sm" variant="outline" onClick={handleSearch} className="border-[#1a73e8]/30 text-[#1a73e8] hover:bg-[#e8f0fe]">Rechercher</Button>
                </div>
            )}

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <>
                    {tab === 'accounts' && <AccountTable data={accounts} onDelete={handleDelete} />}
                    {tab === 'plan' && <SimpleTable data={planComptable} columns={['code', 'label', 'type', 'classe']} />}
                    {tab === 'taxes' && <SimpleTable data={taxes} columns={['name', 'rate', 'type', 'active']} />}
                    {tab === 'currencies' && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <SimpleTable data={currencies} columns={['code', 'name', 'symbol']} />
                            <SimpleTable data={exchangeRates} columns={['fromCurrency', 'toCurrency', 'rate', 'date']} />
                        </div>
                    )}
                </>
            )}
        </div>
    );
}

function AccountTable({ data, onDelete }: { data: any[]; onDelete: (id: string) => void }) {
    if (!data.length) return <Empty />;
    return (
        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
            <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                    <tr>
                        <th className="px-4 py-3 text-left">Numéro</th>
                        <th className="px-4 py-3 text-left">Intitulé</th>
                        <th className="px-4 py-3 text-left">Type</th>
                        <th className="px-4 py-3 text-right">Solde</th>
                        <th className="px-4 py-3 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                    {data.map((a: any, i: number) => (
                        <tr key={a.id ?? i} className="hover:bg-gray-50">
                            <td className="px-4 py-3 font-mono font-medium">{a.accountNumber ?? a.number ?? '—'}</td>
                            <td className="px-4 py-3">{a.label ?? a.name ?? '—'}</td>
                            <td className="px-4 py-3"><Badge variant="outline">{a.accountType ?? a.type ?? '—'}</Badge></td>
                            <td className="px-4 py-3 text-right font-semibold">{a.balance?.toLocaleString() ?? '—'}</td>
                            <td className="px-4 py-3 flex justify-center">
                                <Button size="sm" variant="ghost" onClick={() => onDelete(a.id)} className="text-red-500 h-7">
                                    <Trash2 className="h-3.5 w-3.5" />
                                </Button>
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
