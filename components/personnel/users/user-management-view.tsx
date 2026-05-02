"use client"

import { useState, useEffect, useCallback } from "react"
import type { OrganizationMember } from "@/lib/models/OrganizationMember"
import type { Role } from "@/lib/models/Role"
import type { Agency } from "@/lib/models/Agency"
import { EmployeesRolesService } from "@/lib/services/EmployeesRolesService"
import { AgenciesService } from "@/lib/services/AgenciesService"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, RefreshCw, User2 } from "lucide-react"
import { NewUserDialog } from "./new-user-dialog"
import { UserForm } from "./user-form"

export function UserManagementView() {
    const [employees, setEmployees] = useState<OrganizationMember[]>([])
    const [roles, setRoles] = useState<Role[]>([])
    const [agencies, setAgencies] = useState<Agency[]>([])
    const [selected, setSelected] = useState<OrganizationMember | null>(null)
    const [search, setSearch] = useState("")
    const [isLoading, setIsLoading] = useState(true)
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    const fetchAll = useCallback(async () => {
        setIsLoading(true)
        try {
            const [emps, rls, agcs] = await Promise.all([
                EmployeesRolesService.getEmployees().catch(() => []),
                EmployeesRolesService.getRoles().catch(() => []),
                AgenciesService.getActiveAgencies().catch(() => []),
            ])
            const toArray = <T,>(v: unknown): T[] =>
                Array.isArray(v) ? (v as T[]) : Array.isArray((v as any)?.content) ? (v as any).content : []
            setEmployees(toArray<OrganizationMember>(emps))
            setRoles(toArray<Role>(rls))
            setAgencies(toArray<Agency>(agcs))
        } catch {
            // errors caught per-call above
        } finally {
            setIsLoading(false)
        }
    }, [])

    useEffect(() => { fetchAll() }, [fetchAll])

    // Sync selected employee with latest data after refresh
    useEffect(() => {
        if (selected) {
            const fresh = employees.find(e => e.id === selected.id)
            if (fresh) setSelected(fresh)
        }
    }, [employees]) // eslint-disable-line react-hooks/exhaustive-deps

    const filtered = employees.filter(e => {
        const name = `${e.userFirstName ?? ''} ${e.userLastName ?? ''}`.toLowerCase()
        const email = (e.userEmail ?? '').toLowerCase()
        const matricule = (e.matricule ?? '').toLowerCase()
        const q = search.toLowerCase()
        return name.includes(q) || email.includes(q) || matricule.includes(q)
    })

    return (
        <div className="h-full flex gap-4">
            {/* Employee list */}
            <Card className="w-1/3 flex flex-col">
                <CardHeader>
                    <div className="flex justify-between items-center">
                        <CardTitle className="text-base">Employés ({employees.length})</CardTitle>
                        <div className="flex gap-1">
                            <Button size="icon" variant="ghost" onClick={fetchAll} title="Actualiser">
                                <RefreshCw className="h-4 w-4" />
                            </Button>
                            <Button size="sm" onClick={() => setIsDialogOpen(true)}>
                                <Plus className="mr-2 h-4 w-4" /> Ajouter
                            </Button>
                        </div>
                    </div>
                    <Input
                        placeholder="Rechercher..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="mt-2"
                    />
                </CardHeader>
                <CardContent className="flex-grow overflow-y-auto p-2">
                    {isLoading ? (
                        <p className="text-sm text-center text-muted-foreground py-8">Chargement...</p>
                    ) : filtered.length === 0 ? (
                        <div className="text-center py-10">
                            <User2 className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                            <p className="text-sm text-muted-foreground">Aucun employé trouvé</p>
                        </div>
                    ) : (
                        <div className="space-y-1">
                            {filtered.map(emp => (
                                <div
                                    key={emp.id}
                                    onClick={() => setSelected(emp)}
                                    className={`p-2.5 rounded-md cursor-pointer transition-colors ${
                                        selected?.id === emp.id ? 'bg-primary/10 border border-primary/20' : 'hover:bg-accent'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2">
                                        <p className="font-medium text-sm truncate">
                                            {emp.userFirstName} {emp.userLastName}
                                        </p>
                                        <Badge
                                            variant={emp.active ? "default" : "secondary"}
                                            className="text-[10px] shrink-0"
                                        >
                                            {emp.active ? "Actif" : "Inactif"}
                                        </Badge>
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate">{emp.userEmail}</p>
                                    <p className="text-xs text-muted-foreground">{emp.roleName ?? '–'} {emp.agencyName ? `· ${emp.agencyName}` : ''}</p>
                                    {emp.matricule && <p className="text-[10px] font-mono text-muted-foreground/70">{emp.matricule}</p>}
                                </div>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Employee detail */}
            <div className="w-2/3">
                {selected ? (
                    <UserForm
                        key={selected.id}
                        employee={selected}
                        roles={roles}
                        agencies={agencies}
                        onUpdate={async () => {
                            await fetchAll()
                        }}
                        onDelete={async () => {
                            await EmployeesRolesService.removeEmployee(selected.id!)
                            setSelected(null)
                            await fetchAll()
                        }}
                    />
                ) : (
                    <Card className="h-full flex items-center justify-center">
                        <div className="text-center">
                            <User2 className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                            <p className="text-muted-foreground text-sm">
                                Sélectionnez un employé pour voir ses détails
                            </p>
                            <Button
                                variant="outline"
                                size="sm"
                                className="mt-4"
                                onClick={() => setIsDialogOpen(true)}
                            >
                                <Plus className="mr-2 h-4 w-4" /> Inviter un employé
                            </Button>
                        </div>
                    </Card>
                )}
            </div>

            <NewUserDialog
                isOpen={isDialogOpen}
                onClose={() => setIsDialogOpen(false)}
                roles={roles}
                agencies={agencies}
                onSuccess={async () => {
                    setIsDialogOpen(false)
                    await fetchAll()
                }}
            />
        </div>
    )
}
