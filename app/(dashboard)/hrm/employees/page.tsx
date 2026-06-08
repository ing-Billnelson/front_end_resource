"use client";

import { useEffect, useState } from "react";
import { getEmployees, inviteEmployee, deleteEmployee, getEmployeeRoles } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, Trash2, Mail } from "lucide-react";

export default function HrmEmployeesPage() {
    const [employees, setEmployees] = useState<any[]>([]);
    const [roles, setRoles] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const load = () => {
        setLoading(true);
        Promise.all([
            getEmployees().catch(() => []),
            getEmployeeRoles().catch(() => []),
        ]).then(([e, r]) => { setEmployees(e); setRoles(r); }).finally(() => setLoading(false));
    };

    useEffect(() => { load(); }, []);

    const handleDelete = async (id: string) => { await deleteEmployee(id).catch(console.error); load(); };
    const handleInvite = async () => {
        const email = prompt('Email de l\'employé à inviter :');
        if (email) await inviteEmployee({ email }).catch(console.error);
        load();
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight text-gray-900">Employés</h2>
                    <p className="text-sm text-gray-500">{employees.length} employé{employees.length !== 1 ? 's' : ''}</p>
                </div>
                <div className="flex gap-2">
                    <Button size="sm" variant="outline" onClick={handleInvite}>
                        <Mail className="h-4 w-4 mr-1" /> Inviter
                    </Button>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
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
        </div>
    );
}
