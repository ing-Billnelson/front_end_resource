"use client";

import { useEffect, useState } from "react";
import {
    getAdminRoles, createAdminRole, deleteAdminRole, cloneAdminRole,
    getAdminPermissions, updateAdminRolePermissions, getAdminRoleTemplates,
    getAdminAudit,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Copy, ShieldCheck } from "lucide-react";

export default function HrmRolesPage() {
    const [roles, setRoles] = useState<any[]>([]);
    const [permissions, setPermissions] = useState<any[]>([]);
    const [templates, setTemplates] = useState<any[]>([]);
    const [audit, setAudit] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState<'roles' | 'permissions' | 'audit'>('roles');

    const load = () => {
        setLoading(true);
        Promise.all([
            getAdminRoles().catch(() => []),
            getAdminPermissions().catch(() => []),
            getAdminRoleTemplates().catch(() => []),
            getAdminAudit().catch(() => []),
        ]).then(([r, p, t, a]) => { setRoles(r); setPermissions(p); setTemplates(t); setAudit(a); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleDelete = async (id: string) => { await deleteAdminRole(id).catch(console.error); load(); };
    const handleClone = async (id: string) => { await cloneAdminRole(id).catch(console.error); load(); };

    const TABS = [
        { key: 'roles', label: `Rôles (${roles.length})` },
        { key: 'permissions', label: `Permissions (${permissions.length})` },
        { key: 'audit', label: `Audit Admin (${audit.length})` },
    ] as const;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Rôles & Permissions</h2>
                    <p className="text-sm text-gray-500">Gestion des rôles, droits et audit d'administration</p>
                </div>
                <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                    <Plus className="h-4 w-4 mr-1" /> Nouveau rôle
                </Button>
            </div>

            {templates.length > 0 && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                    <p className="text-sm font-medium text-blue-800 mb-2">Modèles de rôles disponibles ({templates.length})</p>
                    <div className="flex flex-wrap gap-2">
                        {templates.map((t: any, i: number) => (
                            <Badge key={i} variant="outline" className="text-blue-700 border-blue-300">
                                {t.name ?? `Template #${i + 1}`}
                            </Badge>
                        ))}
                    </div>
                </div>
            )}

            <div className="flex gap-2 border-b pb-2">
                {TABS.map(t => (
                    <button key={t.key} onClick={() => setTab(t.key as any)}
                        className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors ${tab === t.key ? 'bg-blue-600 text-white' : 'text-gray-500 hover:text-gray-700'}`}>
                        {t.label}
                    </button>
                ))}
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {tab === 'roles' && (!roles.length ? <div className="p-12 text-center text-gray-400 italic">Aucun rôle</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Nom</th>
                                    <th className="px-4 py-3 text-left">Description</th>
                                    <th className="px-4 py-3 text-right">Permissions</th>
                                    <th className="px-4 py-3 text-left">Portée</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {roles.map((r: any, i: number) => (
                                    <tr key={r.id ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium flex items-center gap-2">
                                            <ShieldCheck className="h-4 w-4 text-blue-500" />
                                            {r.name ?? `Rôle #${i + 1}`}
                                        </td>
                                        <td className="px-4 py-3 text-gray-500">{r.description ?? '—'}</td>
                                        <td className="px-4 py-3 text-right">{r.permissions?.length ?? r.permissionCount ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{r.scope ?? r.level ?? '—'}</Badge></td>
                                        <td className="px-4 py-3 flex justify-center gap-1">
                                            <Button size="sm" variant="outline" onClick={() => handleClone(r.id)} className="h-7">
                                                <Copy className="h-3 w-3 mr-1" /> Cloner
                                            </Button>
                                            <Button size="sm" variant="ghost" onClick={() => handleDelete(r.id)} className="h-7 text-red-500">
                                                <Trash2 className="h-3.5 w-3.5" />
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}

                    {tab === 'permissions' && (!permissions.length ? <div className="p-12 text-center text-gray-400 italic">Aucune permission</div> : (
                        <div className="p-4">
                            <div className="flex flex-wrap gap-2">
                                {permissions.map((p: any, i: number) => (
                                    <Badge key={i} variant="outline" className="text-xs px-2 py-1">
                                        {p.code ?? p.name ?? `Permission #${i + 1}`}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    ))}

                    {tab === 'audit' && (!audit.length ? <div className="p-12 text-center text-gray-400 italic">Aucun audit</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Action</th>
                                    <th className="px-4 py-3 text-left">Utilisateur</th>
                                    <th className="px-4 py-3 text-left">Date</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {audit.map((a: any, i: number) => (
                                    <tr key={i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">{a.action ?? '—'}</td>
                                        <td className="px-4 py-3">{a.userId ?? a.user ?? '—'}</td>
                                        <td className="px-4 py-3">{a.createdAt ?? a.date ?? '—'}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ))}
                </div>
            )}
        </div>
    );
}
