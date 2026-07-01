"use client";

import { useEffect, useState } from "react";
import { getEmployees, inviteEmployee, deleteEmployee, getEmployeeRoles } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Plus, Trash2, Mail, AlertCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface InviteForm {
    email: string;
    roleId: string;
    agencyId: string;
    permissions: string;
}

export default function HrmEmployeesPage() {
    const [employees, setEmployees] = useState<any[]>([]);
    const [roles, setRoles] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [inviteOpen, setInviteOpen] = useState(false);
    const [saving, setSaving] = useState(false);
    const [formError, setFormError] = useState<string | null>(null);
    const [form, setForm] = useState<InviteForm>({ email: '', roleId: '', agencyId: '', permissions: '' });

    const load = () => {
        setLoading(true);
        Promise.all([
            getEmployees().catch(() => []),
            getEmployeeRoles().catch(() => []),
        ]).then(([e, r]) => { setEmployees(e); setRoles(r); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleDelete = async (id: string) => {
        await deleteEmployee(id).catch(console.error);
        load();
    };

    const handleInviteSubmit = async () => {
        setFormError(null);
        if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) {
            setFormError("Veuillez saisir un email valide.");
            return;
        }
        if (!form.roleId?.trim()) {
            setFormError("Veuillez sélectionner un rôle — sans rôle, l'employé n'aura aucun droit applicatif.");
            return;
        }
        setSaving(true);
        try {
            const permissionIds = form.permissions
                ? form.permissions.split(',').map(p => p.trim()).filter(Boolean)
                : undefined;
            await inviteEmployee({
                email: form.email,
                roleId: form.roleId,
                agencyId: form.agencyId || undefined,
                permissions: permissionIds,
            });
            toast.success("Invitation envoyée avec succès.");
            setInviteOpen(false);
            setForm({ email: '', roleId: '', agencyId: '', permissions: '' });
            load();
        } catch (e: any) {
            setFormError(e?.message ?? "Erreur lors de l'invitation");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Employés</h2>
                    <p className="text-sm text-gray-500">{employees.length} employé{employees.length !== 1 ? 's' : ''}</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={() => setInviteOpen(true)}>
                        <Mail className="h-4 w-4 mr-1" /> Inviter
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white" onClick={() => setInviteOpen(true)}>
                        <Plus className="h-4 w-4 mr-1" /> Nouvel employé
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-2">
                <div className="bg-white rounded-xl p-4 shadow-sm border text-center">
                    <p className="text-2xl font-bold text-blue-600">{employees.length}</p>
                    <p className="text-xs text-gray-500">Total employés</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border text-center">
                    <p className="text-2xl font-bold text-green-600">{employees.filter((e: any) => e.active !== false).length}</p>
                    <p className="text-xs text-gray-500">Actifs</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border text-center">
                    <p className="text-2xl font-bold text-purple-600">{roles.length}</p>
                    <p className="text-xs text-gray-500">Rôles disponibles</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm border text-center">
                    <p className="text-2xl font-bold text-orange-500">{employees.filter((e: any) => e.active === false).length}</p>
                    <p className="text-xs text-gray-500">Inactifs</p>
                </div>
            </div>

            {loading ? <div className="text-center py-12 text-gray-400">Chargement…</div> : (
                <div className="bg-white rounded-xl shadow-sm border overflow-hidden">
                    {!employees.length ? <div className="p-12 text-center text-gray-400 italic">Aucun employé</div> : (
                        <table className="w-full text-sm">
                            <thead className="bg-gray-50 text-gray-600 text-xs uppercase">
                                <tr>
                                    <th className="px-4 py-3 text-left">Nom</th>
                                    <th className="px-4 py-3 text-left">Email</th>
                                    <th className="px-4 py-3 text-left">Rôle</th>
                                    <th className="px-4 py-3 text-left">Département</th>
                                    <th className="px-4 py-3 text-left">Statut</th>
                                    <th className="px-4 py-3 text-center">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {employees.map((e: any, i: number) => (
                                    <tr key={e.id ?? e.membershipId ?? i} className="hover:bg-gray-50">
                                        <td className="px-4 py-3 font-medium">
                                            {e.firstName ? `${e.firstName} ${e.lastName ?? ''}` : e.name ?? `Employé #${i + 1}`}
                                        </td>
                                        <td className="px-4 py-3 text-gray-500">{e.email ?? '—'}</td>
                                        <td className="px-4 py-3"><Badge variant="outline">{e.role ?? e.roleName ?? '—'}</Badge></td>
                                        <td className="px-4 py-3">{e.department ?? e.departmentName ?? '—'}</td>
                                        <td className="px-4 py-3">
                                            <Badge variant={e.active !== false ? 'default' : 'secondary'}>{e.active !== false ? 'Actif' : 'Inactif'}</Badge>
                                        </td>
                                        <td className="px-4 py-3 flex justify-center">
                                            <Button size="sm" variant="ghost" onClick={() => handleDelete(e.id ?? e.membershipId)} className="h-7 text-red-500">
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

            {/* Invite Dialog */}
            <Dialog open={inviteOpen} onOpenChange={(open) => { setInviteOpen(open); if (!open) setFormError(null); }}>
                <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                        <DialogTitle>Inviter un employé</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 py-2">
                        {formError && (
                            <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-700">
                                <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                                <span>{formError}</span>
                            </div>
                        )}
                        <div className="space-y-2">
                            <Label htmlFor="inv-email">Email <span className="text-red-500">*</span></Label>
                            <Input
                                id="inv-email"
                                type="email"
                                placeholder="employe@entreprise.com"
                                className={formError && !form.email ? 'border-red-400 focus-visible:ring-red-300' : ''}
                                value={form.email}
                                onChange={e => { setFormError(null); setForm(f => ({ ...f, email: e.target.value })); }}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="inv-role">Rôle <span className="text-red-500">*</span></Label>
                            {roles.length > 0 ? (
                                <Select value={form.roleId} onValueChange={v => setForm(f => ({ ...f, roleId: v }))}>
                                    <SelectTrigger id="inv-role" className={formError && !form.roleId ? 'border-red-400' : ''}>
                                        <SelectValue placeholder="Sélectionner un rôle…" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {roles.map((r: any) => (
                                            <SelectItem key={r.id ?? r.code} value={r.id ?? r.code}>
                                                {r.name ?? r.code}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>
                            ) : (
                                <Input
                                    id="inv-role"
                                    placeholder="ID du rôle"
                                    value={form.roleId}
                                    onChange={e => setForm(f => ({ ...f, roleId: e.target.value }))}
                                />
                            )}
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="inv-agency">Agence / Siège (agencyId)</Label>
                            <Input
                                id="inv-agency"
                                placeholder="UUID de l'agence siège"
                                value={form.agencyId}
                                onChange={e => setForm(f => ({ ...f, agencyId: e.target.value }))}
                            />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="inv-perms">Permissions supplémentaires (séparées par virgule)</Label>
                            <Input
                                id="inv-perms"
                                placeholder="sales:read, inventory:read"
                                value={form.permissions}
                                onChange={e => setForm(f => ({ ...f, permissions: e.target.value }))}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setInviteOpen(false)} disabled={saving}>Annuler</Button>
                        <Button onClick={handleInviteSubmit} disabled={saving}>
                            {saving ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Envoi…</> : "Envoyer l'invitation"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
