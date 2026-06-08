"use client";

import { useEffect, useState } from "react";
import {
    getGeneralOptions, updateGeneralOptions,
    getDocumentSequences, createDocumentSequence,
    getBusinessDomains, createBusinessDomain,
    getAdminSettings, getAdminGovernance,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Save } from "lucide-react";

export default function SettingsGeneralPage() {
    const [options, setOptions] = useState<any>(null);
    const [sequences, setSequences] = useState<any[]>([]);
    const [domains, setDomains] = useState<any[]>([]);
    const [adminSettings, setAdminSettings] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'general' | 'sequences' | 'domains'>('general');

    const load = () => {
        setLoading(true);
        Promise.all([
            getGeneralOptions().catch(() => null),
            getDocumentSequences().catch(() => []),
            getBusinessDomains().catch(() => []),
            getAdminSettings().catch(() => null),
        ]).then(([opt, seq, dom, adm]) => {
            setOptions(opt); setSequences(seq); setDomains(dom); setAdminSettings(adm);
        }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleSave = async () => {
        if (options) await updateGeneralOptions(options).catch(console.error);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Options Générales</h2>
                    <p className="text-sm text-gray-500">Configuration globale, séquences et domaines métier</p>
                </div>
                {tab === 'general' && (
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={handleSave}>
                        <Save className="h-4 w-4 mr-1" /> Enregistrer
                    </Button>
                )}
            </div>

            <div className="flex gap-2 border-b pb-2">
                {[
                    { key: 'general', label: 'Paramètres généraux' },
                    { key: 'sequences', label: `Séquences (${sequences.length})` },
                    { key: 'domains', label: `Domaines métier (${domains.length})` },
                ].map(t => (
                    <button key={t.key} onClick={() => setTab(t.key as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <>
                    {tab === 'general' && (
                        <div className="bg-white rounded-xl shadow-sm border p-6 space-y-4">
                            {!options ? <p className="text-gray-400 italic">Aucun paramètre</p> : Object.entries(options).map(([k, v]) => (
                                <div key={k} className="flex items-center justify-between py-2 border-b last:border-0">
                                    <label className="text-sm font-medium text-gray-700 capitalize">{k.replace(/([A-Z])/g, ' $1')}</label>
                                    <span className="text-sm text-gray-600">{String(v ?? '—')}</span>
                                </div>
                            ))}
                        </div>
                    )}

                    {tab === 'sequences' && (
                        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                            <div className="px-4 py-3 border-b bg-gray-50 flex items-center justify-between">
                                <span className="font-semibold text-sm">Séquences de numérotation</span>
                                <Button size="sm" variant="outline" className="h-7"><Plus className="h-3 w-3 mr-1" /> Nouvelle</Button>
                            </div>
                            {!sequences.length ? <div className="p-12 text-center text-gray-400 italic">Aucune séquence</div> : (
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                        <tr>
                                            <th className="px-4 py-3 text-left">Document</th>
                                            <th className="px-4 py-3 text-left">Préfixe</th>
                                            <th className="px-4 py-3 text-right">Dernier numéro</th>
                                            <th className="px-4 py-3 text-left">Suffixe</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {sequences.map((s: any, i: number) => (
                                            <tr key={s.id ?? i} className="hover:bg-gray-50">
                                                <td className="px-4 py-3 font-medium"><Badge variant="outline">{s.documentType ?? '—'}</Badge></td>
                                                <td className="px-4 py-3 font-mono">{s.prefix ?? '—'}</td>
                                                <td className="px-4 py-3 text-right font-bold">{s.lastNumber ?? s.currentSequence ?? '0'}</td>
                                                <td className="px-4 py-3 font-mono">{s.suffix ?? '—'}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    )}

                    {tab === 'domains' && (
                        <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                            <div className="px-4 py-3 border-b bg-gray-50 flex items-center justify-between">
                                <span className="font-semibold text-sm">Domaines métier</span>
                                <Button size="sm" variant="outline" className="h-7"><Plus className="h-3 w-3 mr-1" /> Nouveau</Button>
                            </div>
                            {!domains.length ? <div className="p-12 text-center text-gray-400 italic">Aucun domaine métier</div> : (
                                <div className="p-4 flex flex-wrap gap-2">
                                    {domains.map((d: any, i: number) => (
                                        <Badge key={i} variant="secondary" className="px-3 py-1.5 text-sm">
                                            {d.name ?? d.label ?? d.code ?? `Domaine #${i + 1}`}
                                        </Badge>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
