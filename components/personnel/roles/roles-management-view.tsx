"use client"

import { useState, useEffect, useCallback } from "react"
import type { Role } from "@/lib/models/Role"
import type { Permission } from "@/lib/models/Permission"
import { EmployeesRolesService, formatPersonnelApiError, type CreateRoleRequest } from "@/lib/services/EmployeesRolesService"
import { rolePermissionCodes } from "@/lib/personnel/permissions"
import { FeedbackBanner } from "@/components/personnel/feedback-banner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Plus, RefreshCw, Shield, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { RoleForm } from "./profile-form"

export function RolesManagementView() {
    const [roles, setRoles] = useState<Role[]>([])
    const [permissions, setPermissions] = useState<Permission[]>([])
    const [selected, setSelected] = useState<Role | null>(null)
    const [isLoading, setIsLoading] = useState(true)
    const [isRefreshing, setIsRefreshing] = useState(false)
    const [fetchError, setFetchError] = useState<string | null>(null)
    const [isCreateOpen, setIsCreateOpen] = useState(false)

    const fetchAll = useCallback(async (silent = false) => {
        if (silent) setIsRefreshing(true)
        else setIsLoading(true)
        setFetchError(null)
        try {
            const [rls, perms] = await Promise.all([
                EmployeesRolesService.getRoles(),
                EmployeesRolesService.getAllPermissions(),
            ])
            setRoles(rls as Role[])
            setPermissions(perms as Permission[])
            if (selected) {
                const fresh = (rls as Role[]).find(r => r.id === selected.id)
                if (fresh) setSelected(fresh)
            }
        } catch (e: unknown) {
            setFetchError(formatPersonnelApiError(e))
            if (!silent) {
                setRoles([])
                setPermissions([])
            }
        } finally {
            setIsLoading(false)
            setIsRefreshing(false)
        }
    }, [selected?.id]) // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => { fetchAll() }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const handleDeleteRole = async (roleId: string) => {
        try {
            await EmployeesRolesService.deleteRole(roleId)
            toast.success("Rôle supprimé.")
            setSelected(null)
            await fetchAll(true)
        } catch (e: unknown) {
            toast.error(formatPersonnelApiError(e))
            throw e
        }
    }

    return (
        <div className="h-full flex flex-col gap-3">
            {fetchError && (
                <FeedbackBanner variant="error" message={fetchError} onRetry={() => fetchAll()} />
            )}
            <div className="flex-1 flex gap-4 min-h-0">
                <Card className="w-1/3 flex flex-col">
                    <CardHeader>
                        <div className="flex justify-between items-center">
                            <CardTitle className="text-base">Rôles ({roles.length})</CardTitle>
                            <div className="flex gap-1">
                                <Button size="icon" variant="ghost" onClick={() => fetchAll(true)} disabled={isRefreshing}>
                                    <RefreshCw className={`h-4 w-4 ${isRefreshing ? 'animate-spin' : ''}`} />
                                </Button>
                                <Button size="sm" onClick={() => setIsCreateOpen(true)}>
                                    <Plus className="mr-2 h-4 w-4" /> Nouveau
                                </Button>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow overflow-y-auto p-2">
                        {isLoading ? (
                            <div className="flex flex-col items-center py-8 text-muted-foreground">
                                <Loader2 className="h-6 w-6 animate-spin mb-2" />
                                <p className="text-sm">Chargement des rôles…</p>
                            </div>
                        ) : roles.length === 0 ? (
                            <div className="text-center py-10">
                                <Shield className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                <p className="text-sm text-muted-foreground">Aucun rôle défini</p>
                                <Button variant="outline" size="sm" className="mt-3" onClick={() => setIsCreateOpen(true)}>
                                    <Plus className="mr-2 h-4 w-4" /> Créer un rôle
                                </Button>
                            </div>
                        ) : (
                            <div className="space-y-1">
                                {roles.map(role => (
                                    <div
                                        key={role.id}
                                        onClick={() => setSelected(role)}
                                        className={`p-2.5 rounded-md cursor-pointer transition-colors ${
                                            selected?.id === role.id ? 'bg-primary/10 border border-primary/20' : 'hover:bg-accent'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between">
                                            <p className="font-medium text-sm">{role.name}</p>
                                            <Badge variant="outline" className="text-[10px]">
                                                {rolePermissionCodes(role.permissions as unknown[]).length} perm.
                                            </Badge>
                                        </div>
                                        {role.description && (
                                            <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">{role.description}</p>
                                        )}
                                    </div>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                <div className="w-2/3">
                    {selected ? (
                        <RoleForm
                            key={selected.id}
                            role={selected}
                            allPermissions={permissions}
                            onSave={async (permissionIds) => {
                                await EmployeesRolesService.replaceRolePermissions(selected.id!, { permissionIds })
                                toast.success("Permissions mises à jour.")
                                await fetchAll(true)
                            }}
                            onDelete={() => handleDeleteRole(selected.id!)}
                        />
                    ) : (
                        <Card className="h-full flex items-center justify-center">
                            <div className="text-center">
                                <Shield className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                                <p className="text-muted-foreground text-sm">Sélectionnez un rôle pour configurer ses permissions</p>
                            </div>
                        </Card>
                    )}
                </div>
            </div>

            <CreateRoleDialog
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                onSuccess={async (newRole) => {
                    setIsCreateOpen(false)
                    toast.success("Rôle créé.")
                    await fetchAll(true)
                    setSelected(newRole)
                }}
            />
        </div>
    )
}

const createSchema = z.object({
    name: z.string().min(2, "Nom requis (2 car. min)"),
    description: z.string().optional(),
})

function CreateRoleDialog({ isOpen, onClose, onSuccess }: {
    isOpen: boolean
    onClose: () => void
    onSuccess: (role: Role) => void
}) {
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const form = useForm<CreateRoleRequest>({
        resolver: zodResolver(createSchema),
        defaultValues: { name: "", description: "" },
    })

    const handleSubmit = async (values: CreateRoleRequest) => {
        setSubmitting(true)
        setError(null)
        try {
            const role = await EmployeesRolesService.createRole(values)
            form.reset()
            onSuccess(role)
        } catch (e: unknown) {
            setError(formatPersonnelApiError(e))
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={open => { if (!open) onClose() }}>
            <DialogContent className="sm:max-w-[400px]">
                <DialogHeader><DialogTitle>Nouveau rôle</DialogTitle></DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nom du rôle <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="Ex: Commercial senior" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="description" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Description</FormLabel>
                                <FormControl><Input placeholder="Description…" {...field} /></FormControl>
                            </FormItem>
                        )} />
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <DialogFooter>
                            <Button type="button" variant="outline" onClick={onClose}>Annuler</Button>
                            <Button type="submit" disabled={submitting}>
                                {submitting ? "Création…" : "Créer le rôle"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}
