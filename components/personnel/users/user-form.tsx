"use client"

import { useState } from "react"
import type { OrganizationMember } from "@/lib/models/OrganizationMember"
import type { Role } from "@/lib/models/Role"
import type { Agency } from "@/lib/models/Agency"
import { formatPersonnelApiError } from "@/lib/services/EmployeesRolesService"
import { rolePermissionCodes } from "@/lib/personnel/permissions"
import { FeedbackBanner } from "@/components/personnel/feedback-banner"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Trash2 } from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

interface UserFormProps {
    employee: OrganizationMember
    roles: Role[]
    agencies: Agency[]
    onUpdate: () => Promise<void>
    onDelete: () => Promise<void>
}

export function UserForm({ employee, roles, onDelete }: UserFormProps) {
    const [deleting, setDeleting] = useState(false)
    const [errorMsg, setErrorMsg] = useState<string | null>(null)

    const selectedRole = roles.find(r => r.id === employee.roleId)
    const permCount = rolePermissionCodes(selectedRole?.permissions as unknown[])

    const handleDelete = async () => {
        setDeleting(true)
        setErrorMsg(null)
        try {
            await onDelete()
        } catch (e: unknown) {
            setErrorMsg(formatPersonnelApiError(e))
        } finally {
            setDeleting(false)
        }
    }

    const initials = `${employee.userFirstName?.charAt(0) ?? ''}${employee.userLastName?.charAt(0) ?? ''}`.toUpperCase() || '?'

    return (
        <div className="h-full flex flex-col gap-4 overflow-y-auto">
            <Card>
                <CardContent className="pt-5">
                    <div className="flex items-start gap-4">
                        <Avatar className="h-14 w-14 shrink-0">
                            <AvatarFallback className="text-lg font-bold bg-primary/10 text-primary">{initials}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <h2 className="text-lg font-bold">{employee.userFirstName} {employee.userLastName}</h2>
                                <Badge variant={employee.active ? "default" : "secondary"}>
                                    {employee.active ? "Actif" : "Inactif"}
                                </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{employee.userEmail}</p>
                            <div className="flex gap-3 text-xs text-muted-foreground mt-1 flex-wrap items-center">
                                {employee.roleName && (
                                    <span>Rôle: <span className="font-medium text-foreground">{employee.roleName}</span>
                                        {permCount.length > 0 && (
                                            <span className="text-muted-foreground"> ({permCount.length} perm.)</span>
                                        )}
                                    </span>
                                )}
                                {!employee.roleId && (
                                    <Badge variant="destructive" className="text-[10px]">Sans rôle</Badge>
                                )}
                                {employee.agencyName && <span>Site: {employee.agencyName}</span>}
                                {employee.joinedAt && (
                                    <span>Rejoint le {format(new Date(employee.joinedAt), 'dd MMM yyyy', { locale: fr })}</span>
                                )}
                            </div>
                        </div>
                        <AlertDialog>
                            <AlertDialogTrigger asChild>
                                <Button type="button" size="sm" variant="destructive" disabled={deleting}>
                                    <Trash2 className="mr-1 h-3.5 w-3.5" /> Retirer
                                </Button>
                            </AlertDialogTrigger>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Retirer ce membre ?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        {employee.userFirstName} {employee.userLastName} ne pourra plus accéder à cette organisation.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Annuler</AlertDialogCancel>
                                    <AlertDialogAction className="bg-destructive text-destructive-foreground" onClick={handleDelete}>
                                        Retirer
                                    </AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </div>
                    {errorMsg && <FeedbackBanner variant="error" message={errorMsg} className="mt-3" />}
                </CardContent>
            </Card>

            <Card className="flex-1">
                <CardHeader className="pb-2">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Droits effectifs</p>
                </CardHeader>
                <CardContent className="space-y-3">
                    {permCount.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                            {permCount.map(code => (
                                <Badge key={code} variant="secondary" className="text-[10px] font-mono">{code}</Badge>
                            ))}
                        </div>
                    ) : employee.roleId ? (
                        <p className="text-sm text-muted-foreground">Configurez les permissions dans Paramètres → Rôles.</p>
                    ) : (
                        <FeedbackBanner variant="warning" message="Aucun rôle assigné — ce membre n'a aucun droit applicatif." />
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
