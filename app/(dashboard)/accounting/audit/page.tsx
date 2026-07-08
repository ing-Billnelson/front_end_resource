"use client";

import { useEffect, useState } from "react";
import { getAccountingAudit, searchAccountingAudit, getAccountingAttachments, uploadAccountingAttachment } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Upload } from "lucide-react";

export default function AccountingAuditPage() {
    const [audit, setAudit] = useState<any[]>([]);
    const [attachments, setAttachments] = useState<any[]>([]);
    const [search, setSearch] = useState('');
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        Promise.all([
            getAccountingAudit().catch(() => []),
            getAccountingAttachments().catch(() => []),
        ]).then(([a, att]) => { setAudit(a); setAttachments(att); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleSearch = async () => {
        if (!search) return load();
        const results = await searchAccountingAudit(`q=${search}`).catch(() => []);
        setAudit(results);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Audit Comptable</h2>
                    <p className="text-sm text-gray-500">{audit.length} entrée{audit.length !== 1 ? 's' : ''} d'audit</p>
                </div>
                <Button size="sm" variant="outline"><Upload className="h-4 w-4 mr-1" /> Pièce jointe</Button>
            </div>

            <div className="flex gap-2">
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
                        placeholder="Rechercher dans l'audit…"
                        className="pl-9 h-9"
                    />
                </div>
                <Button size="sm" variant="outline" onClick={handleSearch} className="border-[#1a73e8]/30 text-[#1a73e8] hover:bg-[#e8f0fe]">Rechercher</Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="md:col-span-2 bg-white rounded-xl shadow-sm border overflow-hidden">
                    <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm text-gray-700">Journal d'audit</div>
                    {loading ? <div className="p-12 text-center text-gray-400">Chargement…</div> : !audit.length ? (
                        <div className="p-12 text-center text-gray-400 italic">Aucune entrée d'audit</div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Date</th>
                                    <th className="px-4 py-3 text-left">Action</th>
                                    <th className="px-4 py-3 text-left">Utilisateur</th>
                                    <th className="px-4 py-3 text-left">Entité</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {audit.map((a: any, i: number) => (
                                    <tr key={a.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 text-xs">{a.createdAt ?? a.date ?? '—'}</td>
                                        <td className="px-4 py-3 font-medium">{a.action ?? '—'}</td>
                                        <td className="px-4 py-3">{a.userId ?? a.user ?? '—'}</td>
                                        <td className="px-4 py-3 text-gray-500">{a.entityType ?? a.entryId ?? '—'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                <div className="bg-white rounded-xl shadow-sm border">
                    <div className="px-4 py-3 border-b bg-gray-50 font-semibold text-sm text-gray-700">Pièces jointes ({attachments.length})</div>
                    <div className="p-4 space-y-2">
                        {!attachments.length ? <p className="text-sm text-gray-400 italic">Aucune pièce jointe</p> : attachments.map((att: any, i: number) => (
                            <div key={i} className="flex items-center gap-2 text-sm py-1">
                                <span className="text-blue-500">📎</span>
                                <span className="truncate">{att.fileName ?? att.name ?? `Pièce #${i + 1}`}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
