"use client"

import { useState, useMemo, useEffect } from "react"
import type { Role } from "@/lib/models/Role"
import type { Permission } from "@/lib/models/Permission"
import { rolePermissionCodes } from "@/lib/personnel/permissions"
import { formatPersonnelApiError } from "@/lib/personnel/api-error"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Badge } from "@/components/ui/badge"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Shield, Trash2 } from "lucide-react"

interface RoleFormProps {
    role: Role
    allPermissions: Permission[]
    onSave: (permissionIds: string[]) => Promise<void>
    onDelete: () => Promise<void>
}

const ACTION_LABELS: Record<string, string> = {
    READ: 'Lire',
    CREATE: 'Créer',
    UPDATE: 'Modifier',
    DELETE: 'Supprimer',
    EXPORT: 'Exporter',
    MANAGE: 'Gérer',
}

const ACTION_ORDER = ['READ', 'CREATE', 'UPDATE', 'DELETE', 'EXPORT', 'MANAGE']

export function RoleForm({ role, allPermissions, onSave, onDelete }: RoleFormProps) {
    const [saving, setSaving] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const [successMsg, setSuccessMsg] = useState<string | null>(null)
    const [errorMsg, setErrorMsg] = useState<string | null>(null)

    const [checkedIds, setCheckedIds] = useState<Set<string>>(
        () => new Set(rolePermissionCodes(role.permissions as unknown[])),
    )

    useEffect(() => {
        setCheckedIds(new Set(rolePermissionCodes(role.permissions as unknown[])))
    }, [role.id, role.permissions])

    const flash = (msg: string, type: 'ok' | 'err') => {
        if (type === 'ok') { setSuccessMsg(msg); setTimeout(() => setSuccessMsg(null), 3000) }
        else { setErrorMsg(msg); setTimeout(() => setErrorMsg(null), 4000) }
    }

    const toggle = (id: string) => {
        setCheckedIds(prev => {
            const next = new Set(prev)
            next.has(id) ? next.delete(id) : next.add(id)
            return next
        })
    }

    const toggleResource = (ids: string[], allChecked: boolean) => {
        setCheckedIds(prev => {
            const next = new Set(prev)
            ids.forEach(id => allChecked ? next.delete(id) : next.add(id))
            return next
        })
    }

    const toggleAll = (allChecked: boolean) => {
        setCheckedIds(allChecked ? new Set() : new Set(allPermissions.map(p => p.id!).filter(Boolean)))
    }

    // Group permissions by resource
    const groups = useMemo(() => {
        const map = new Map<string, Permission[]>()
        for (const p of allPermissions) {
            const resource = p.resource ?? 'AUTRE'
            if (!map.has(resource)) map.set(resource, [])
            map.get(resource)!.push(p)
        }
        // Sort actions within each group
        for (const [, perms] of map) {
            perms.sort((a, b) => {
                const ai = ACTION_ORDER.indexOf(a.action?.toUpperCase() ?? '')
                const bi = ACTION_ORDER.indexOf(b.action?.toUpperCase() ?? '')
                return (ai === -1 ? 99 : ai) - (bi === -1 ? 99 : bi)
            })
        }
        return map
    }, [allPermissions])

    const allIds = allPermissions.map(p => p.id!).filter(Boolean)
    const allChecked = allIds.length > 0 && allIds.every(id => checkedIds.has(id))
    const someChecked = !allChecked && allIds.some(id => checkedIds.has(id))

    const handleSave = async () => {
        setSaving(true)
        try {
            await onSave(Array.from(checkedIds))
            flash("Permissions mises à jour.", 'ok')
        } catch (e: unknown) {
            flash(formatPersonnelApiError(e), 'err')
        } finally {
            setSaving(false)
        }
    }

    const handleDelete = async () => {
        setDeleting(true)
        try {
            await onDelete()
        } catch (e: unknown) {
            flash(formatPersonnelApiError(e), 'err')
            setDeleting(false)
        }
    }

    return (
        <div className="h-full flex flex-col gap-4 overflow-y-auto">
            {/* Header */}
            <Card>
                <CardContent className="pt-5">
                    <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                <Shield className="h-5 w-5 text-primary" />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold">{role.name}</h2>
                                {role.description && (
                                    <p className="text-sm text-muted-foreground">{role.description}</p>
                                )}
                            </div>
                        </div>
                        <div className="flex gap-2">
                                        <Badge variant="outline">{checkedIds.size} / {allPermissions.length} permission{allPermissions.length !== 1 ? 's' : ''}</Badge>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button size="sm" variant="destructive" disabled={deleting}>
                                        <Trash2 className="mr-1 h-3.5 w-3.5" /> Supprimer le rôle
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Supprimer le rôle "{role.name}" ?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Les employés ayant ce rôle perdront leurs permissions associées.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                                        <AlertDialogAction
                                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                            onClick={handleDelete}
                                        >
                                            Supprimer
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </div>
                    {successMsg && <p className="mt-3 text-sm text-green-700 bg-green-50 border border-green-200 rounded px-3 py-2">{successMsg}</p>}
                    {errorMsg && <p className="mt-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">{errorMsg}</p>}
                </CardContent>
            </Card>

            {/* Permissions */}
            <Card className="flex-1">
                <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Permissions</p>
                        {allPermissions.length > 0 && (
                            <div className="flex items-center gap-2">
                                <Checkbox
                                    id="toggle-all"
                                    checked={allChecked}
                                    data-state={someChecked ? 'indeterminate' : allChecked ? 'checked' : 'unchecked'}
                                    onCheckedChange={() => toggleAll(allChecked)}
                                />
                                <label htmlFor="toggle-all" className="text-sm cursor-pointer select-none text-muted-foreground">
                                    {allChecked ? 'Tout désélectionner' : 'Tout sélectionner'}
                                </label>
                            </div>
                        )}
                    </div>
                </CardHeader>
                <CardContent className="overflow-y-auto space-y-4">
                    {allPermissions.length === 0 ? (
                        <p className="text-sm text-muted-foreground text-center py-6">
                            Aucune permission disponible dans le catalogue.
                        </p>
                    ) : (
                        Array.from(groups.entries()).map(([resource, perms]) => {
                            const ids = perms.map(p => p.id!).filter(Boolean)
                            const groupAllChecked = ids.every(id => checkedIds.has(id))
                            const groupSomeChecked = !groupAllChecked && ids.some(id => checkedIds.has(id))
                            return (
                                <div key={resource} className="rounded-lg border border-gray-100 overflow-hidden">
                                    {/* Resource header */}
                                    <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 border-b border-gray-100">
                                        <Checkbox
                                            id={`group-${resource}`}
                                            checked={groupAllChecked}
                                            data-state={groupSomeChecked ? 'indeterminate' : groupAllChecked ? 'checked' : 'unchecked'}
                                            onCheckedChange={() => toggleResource(ids, groupAllChecked)}
                                        />
                                        <label
                                            htmlFor={`group-${resource}`}
                                            className="text-xs font-semibold uppercase tracking-wider text-gray-600 cursor-pointer select-none"
                                        >
                                            {resource}
                                        </label>
                                        <Badge variant="secondary" className="text-[10px] ml-auto">
                                            {ids.filter(id => checkedIds.has(id)).length} / {ids.length}
                                        </Badge>
                                    </div>
                                    {/* Actions */}
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-px bg-gray-100">
                                        {perms.map(perm => (
                                            <div key={perm.id} className="flex items-center gap-2 px-3 py-2 bg-white">
                                                <Checkbox
                                                    id={`perm-${perm.id}`}
                                                    checked={checkedIds.has(perm.id!)}
                                                    onCheckedChange={() => toggle(perm.id!)}
                                                />
                                                <label
                                                    htmlFor={`perm-${perm.id}`}
                                                    className="text-sm cursor-pointer select-none"
                                                    title={perm.description ?? perm.authority ?? ''}
                                                >
                                                    {ACTION_LABELS[perm.action?.toUpperCase() ?? ''] ?? perm.action}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )
                        })
                    )}
                </CardContent>
                <CardFooter className="border-t pt-4 justify-end">
                    <Button onClick={handleSave} disabled={saving}>
                        {saving ? "Enregistrement..." : "Enregistrer les permissions"}
                    </Button>
                </CardFooter>
            </Card>
        </div>
    )
}
