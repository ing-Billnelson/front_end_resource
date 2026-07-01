"use client"

import { useState, useEffect, useCallback } from "react"
import type { OrganizationMember } from "@/lib/models/OrganizationMember"
import type { Role } from "@/lib/models/Role"
import type { Agency } from "@/lib/models/Agency"
import { EmployeesRolesService, formatPersonnelApiError } from "@/lib/services/EmployeesRolesService"
import { AgenciesService } from "@/lib/services/AgenciesService"
import { FeedbackBanner } from "@/components/personnel/feedback-banner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plus, RefreshCw, User2, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { NewUserDialog } from "./new-user-dialog"
import { UserForm } from "./user-form"

export function UserManagementView() {
    const [employees, setEmployees] = useState<OrganizationMember[]>([])
    const [roles, setRoles] = useState<Role[]>([])
    const [agencies, setAgencies] = useState<Agency[]>([])
    const [selected, setSelected] = useState<OrganizationMember | null>(null)
    const [search, setSearch] = useState("")
    const [isLoading, setIsLoading] = useState(true)
    const [isRefreshing, setIsRefreshing] = useState(false)
    const [fetchError, setFetchError] = useState<string | null>(null)
    const [isDialogOpen, setIsDialogOpen] = useState(false)

    const fetchAll = useCallback(async (silent = false) => {
        if (silent) setIsRefreshing(true)
        else setIsLoading(true)
        setFetchError(null)
        try {
            const [emps, rls, agcs] = await Promise.all([
                EmployeesRolesService.getEmployees(),
                EmployeesRolesService.getRoles(),
                AgenciesService.getActive(),
            ])
            setEmployees(emps as OrganizationMember[])
            setRoles(rls as Role[])
            setAgencies(agcs as Agency[])
        } catch (e: unknown) {
            setFetchError(formatPersonnelApiError(e))
            if (!silent) {
                setEmployees([])
                setRoles([])
            }
        } finally {
            setIsLoading(false)
            setIsRefreshing(false)
        }
    }, [])

    useEffect(() => { fetchAll() }, [fetchAll])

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

    const emptyBecauseSearch = employees.length > 0 && filtered.length === 0

    return (
        <div className="h-full flex flex-col gap-3">
            {fetchError && (
                <FeedbackBanner variant="error" message={fetchError} onRetry={() => fetchAll()} />
            )}
            <div className="flex-1 flex gap-4 min-h-0">
                <Card className="w-1/3 flex flex-col">
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle className="text-base">Membres ({employees.length})</CardTitle>
                            <div className="flex gap-1">
                                <Button size="icon" variant="ghost" onClick={() => fetchAll(true)} disabled={isRefreshing} title="Actualiser">
                                    <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                                </Button>
                                <Button size="sm" onClick={() => setIsDialogOpen(true)}>
                                    <Plus className="mr-2 h-4 w-4" /> Ajouter
                                </Button>
                            </div>
                        </div>
                        <Input placeholder="Rechercher..." value={search} onChange={e => setSearch(e.target.value)} className="mt-2" />
                    </CardHeader>
                    <CardContent className="flex-grow overflow-y-auto p-2">
                        {isLoading ? (
                            <div className="flex flex-col items-center py-8 text-muted-foreground">
                                <Loader2 className="h-6 w-6 animate-spin mb-2" />
                                <p className="text-sm">Chargement des membres…</p>
                            </div>
                        ) : emptyBecauseSearch ? (
                            <p className="text-sm text-center text-muted-foreground py-8">Aucun résultat pour « {search} »</p>
                        ) : filtered.length === 0 ? (
                            <div className="text-center py-10">
                                <User2 className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                <p className="text-sm text-muted-foreground">Aucun membre dans cette organisation</p>
                                <Button variant="outline" size="sm" className="mt-3" onClick={() => setIsDialogOpen(true)}>
                                    <Plus className="mr-2 h-4 w-4" /> Inviter un membre
                                </Button>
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
                                            <Badge variant={emp.active ? "default" : "secondary"} className="text-[10px] shrink-0">
                                                {emp.active ? "Actif" : "Inactif"}
                                            </Badge>
                                        </div>
                                        <p className="text-xs text-muted-foreground truncate">{emp.userEmail}</p>
                                        <p className="text-xs text-muted-foreground">
                                            {emp.matricule && (
                                                <span className="font-mono mr-1">{emp.matricule}</span>
                                            )}
                                            {emp.roleName ?? (emp.roleId ? "Rôle assigné" : "⚠ Sans rôle")}
                                            {emp.agencyName ? ` · ${emp.agencyName}` : ""}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <div className="w-2/3">
                    {selected ? (
                        <UserForm
                            key={selected.id}
                            employee={selected}
                            roles={roles}
                            agencies={agencies}
                            onUpdate={async () => { await fetchAll(true) }}
                            onDelete={async () => {
                                try {
                                    await EmployeesRolesService.removeEmployee(selected.id!)
                                    toast.success("Membre retiré de l'organisation.")
                                    setSelected(null)
                                    await fetchAll(true)
                                } catch (e: unknown) {
                                    toast.error(formatPersonnelApiError(e))
                                    throw e
                                }
                            }}
                        />
                    ) : (
                        <Card className="h-full flex items-center justify-center">
                            <div className="text-center">
                                <User2 className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                                <p className="text-muted-foreground text-sm">Sélectionnez un membre pour voir ses détails</p>
                            </div>
                        </Card>
                    )}
                </div>
            </div>

            <NewUserDialog
                isOpen={isDialogOpen}
                onClose={() => setIsDialogOpen(false)}
                roles={roles}
                agencies={agencies}
                onSuccess={async () => {
                    setIsDialogOpen(false)
                    await fetchAll(true)
                }}
            />
        </div>
    )
}
