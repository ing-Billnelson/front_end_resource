"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import type { OrganizationMember } from "@/lib/models/OrganizationMember"
import type { Role } from "@/lib/models/Role"
import type { Agency } from "@/lib/models/Agency"
import { EmployeesRolesService, type UpdateEmployeeRequest } from "@/lib/services/EmployeesRolesService"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Mail, RefreshCw, Power, PowerOff, Trash2 } from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"

interface UserFormProps {
    employee: OrganizationMember
    roles: Role[]
    agencies: Agency[]
    onUpdate: () => Promise<void>
    onDelete: () => Promise<void>
}

const schema = z.object({
    roleId: z.string().optional(),
    agencyId: z.string().optional(),
    jobTitle: z.string().optional(),
    department: z.string().optional(),
    phoneNumber: z.string().optional(),
    employmentType: z.enum(['FULL_TIME', 'PART_TIME', 'CONTRACTOR', 'INTERN']).optional().or(z.literal("")),
    matricule: z.string().optional(),
})

type FormValues = z.infer<typeof schema>

const EMPLOYMENT_LABELS: Record<string, string> = {
    FULL_TIME: 'Temps plein',
    PART_TIME: 'Temps partiel',
    CONTRACTOR: 'Prestataire',
    INTERN: 'Stagiaire',
}

export function UserForm({ employee, roles, agencies, onUpdate, onDelete }: UserFormProps) {
    const [saving, setSaving] = useState(false)
    const [resending, setResending] = useState(false)
    const [toggling, setToggling] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const [successMsg, setSuccessMsg] = useState<string | null>(null)
    const [errorMsg, setErrorMsg] = useState<string | null>(null)

    const form = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            roleId: employee.roleId ?? "",
            agencyId: employee.agencyId ?? "",
            jobTitle: employee.jobTitle ?? "",
            department: employee.department ?? "",
            phoneNumber: employee.phoneNumber ?? "",
            employmentType: employee.employmentType ?? "",
            matricule: employee.matricule ?? "",
        },
    })

    const flash = (msg: string, type: 'ok' | 'err') => {
        if (type === 'ok') { setSuccessMsg(msg); setTimeout(() => setSuccessMsg(null), 3000) }
        else { setErrorMsg(msg); setTimeout(() => setErrorMsg(null), 4000) }
    }

    const onSubmit = async (values: FormValues) => {
        setSaving(true)
        try {
            const body: UpdateEmployeeRequest = {
                ...(values.roleId && { roleId: values.roleId }),
                ...(values.agencyId && { agencyId: values.agencyId }),
                ...(values.jobTitle && { jobTitle: values.jobTitle }),
                ...(values.department && { department: values.department }),
                ...(values.phoneNumber && { phoneNumber: values.phoneNumber }),
                ...(values.employmentType && { employmentType: values.employmentType as UpdateEmployeeRequest['employmentType'] }),
                ...(values.matricule && { matricule: values.matricule }),
            }
            await EmployeesRolesService.updateEmployee(employee.id!, body)
            await onUpdate()
            flash("Modifications enregistrées.", 'ok')
        } catch (e: any) {
            flash(e?.message ?? "Erreur lors de la mise à jour", 'err')
        } finally {
            setSaving(false)
        }
    }

    const handleToggleActive = async () => {
        setToggling(true)
        try {
            if (employee.active) {
                await EmployeesRolesService.deactivateEmployee(employee.id!)
                flash("Employé désactivé.", 'ok')
            } else {
                await EmployeesRolesService.activateEmployee(employee.id!)
                flash("Employé activé.", 'ok')
            }
            await onUpdate()
        } catch (e: any) {
            flash(e?.message ?? "Erreur", 'err')
        } finally {
            setToggling(false)
        }
    }

    const handleResend = async () => {
        setResending(true)
        try {
            await EmployeesRolesService.resendInvitation(employee.id!)
            flash("Invitation renvoyée par email.", 'ok')
        } catch (e: any) {
            flash(e?.message ?? "Erreur lors du renvoi", 'err')
        } finally {
            setResending(false)
        }
    }

    const handleDelete = async () => {
        setDeleting(true)
        try {
            await onDelete()
        } catch (e: any) {
            flash(e?.message ?? "Erreur lors de la suppression", 'err')
        } finally {
            setDeleting(false)
        }
    }

    const initials = `${employee.userFirstName?.charAt(0) ?? ''}${employee.userLastName?.charAt(0) ?? ''}`.toUpperCase() || '?'

    return (
        <div className="h-full flex flex-col gap-4 overflow-y-auto">
            {/* Header */}
            <Card>
                <CardContent className="pt-5">
                    <div className="flex items-start gap-4">
                        <Avatar className="h-14 w-14 shrink-0">
                            <AvatarFallback className="text-lg font-bold bg-primary/10 text-primary">
                                {initials}
                            </AvatarFallback>
                        </Avatar>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <h2 className="text-lg font-bold">
                                    {employee.userFirstName} {employee.userLastName}
                                </h2>
                                <Badge variant={employee.active ? "default" : "secondary"}>
                                    {employee.active ? "Actif" : "Inactif"}
                                </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground">{employee.userEmail}</p>
                            <div className="flex gap-3 text-xs text-muted-foreground mt-1 flex-wrap">
                                {employee.roleName && <span>Rôle: <span className="font-medium text-foreground">{employee.roleName}</span></span>}
                                {employee.agencyName && <span>Site: <span className="font-medium text-foreground">{employee.agencyName}</span></span>}
                                {employee.matricule && <span>Matricule: <span className="font-mono font-medium text-foreground">{employee.matricule}</span></span>}
                                {employee.joinedAt && (
                                    <span>Rejoint le: <span className="font-medium text-foreground">
                                        {format(new Date(employee.joinedAt), 'dd MMM yyyy', { locale: fr })}
                                    </span></span>
                                )}
                            </div>
                        </div>
                        {/* Actions */}
                        <div className="flex gap-2 shrink-0 flex-wrap justify-end">
                            <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                disabled={resending}
                                onClick={handleResend}
                                title="Renvoyer l'invitation par email"
                            >
                                <RefreshCw className="mr-1 h-3.5 w-3.5" />
                                {resending ? "Envoi..." : "Renvoyer invitation"}
                            </Button>
                            <Button
                                type="button"
                                size="sm"
                                variant={employee.active ? "outline" : "default"}
                                disabled={toggling}
                                onClick={handleToggleActive}
                            >
                                {employee.active
                                    ? <><PowerOff className="mr-1 h-3.5 w-3.5" /> Désactiver</>
                                    : <><Power className="mr-1 h-3.5 w-3.5" /> Activer</>
                                }
                            </Button>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button type="button" size="sm" variant="destructive" disabled={deleting}>
                                        <Trash2 className="mr-1 h-3.5 w-3.5" /> Supprimer
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Supprimer cet employé ?</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            Le compte utilisateur de <strong>{employee.userFirstName} {employee.userLastName}</strong> sera
                                            définitivement supprimé. Cette action est irréversible.
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Annuler</AlertDialogCancel>
                                        <AlertDialogAction
                                            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                            onClick={handleDelete}
                                        >
                                            Supprimer définitivement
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

            {/* Edit form */}
            <Card className="flex-1">
                <CardHeader className="pb-2">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Modifier les informations</p>
                </CardHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)}>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="roleId" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Rôle</FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value || ""}>
                                            <FormControl><SelectTrigger><SelectValue placeholder="Choisir" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                {roles.filter(r => r.id && !r.name?.startsWith('ROLE_TIER_')).map(r => (
                                                    <SelectItem key={r.id!} value={r.id!}>{r.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="agencyId" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Agence / Site</FormLabel>
                                        <Select
                                            onValueChange={(v) => field.onChange(v === "__none__" ? "" : v)}
                                            value={field.value || "__none__"}
                                        >
                                            <FormControl><SelectTrigger><SelectValue placeholder="Aucune" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                <SelectItem value="__none__">Aucune</SelectItem>
                                                {agencies.filter(a => a.id).map(a => (
                                                    <SelectItem key={a.id!} value={a.id!}>{a.name}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="jobTitle" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Poste / Titre</FormLabel>
                                        <FormControl><Input placeholder="Ex: Responsable commercial" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="department" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Département</FormLabel>
                                        <FormControl><Input placeholder="Ex: Ventes" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Téléphone</FormLabel>
                                        <FormControl><Input placeholder="+237 6XX XXX XXX" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="employmentType" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Type de contrat</FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value || ""}>
                                            <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                {Object.entries(EMPLOYMENT_LABELS).map(([val, label]) => (
                                                    <SelectItem key={val} value={val}>{label}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                            </div>
                            <FormField control={form.control} name="matricule" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Matricule</FormLabel>
                                    <FormControl><Input placeholder="Ex: EMP-2025-001" className="font-mono" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </CardContent>
                        <CardFooter className="border-t pt-4 justify-end">
                            <Button type="submit" disabled={saving}>
                                {saving ? "Enregistrement..." : "Enregistrer les modifications"}
                            </Button>
                        </CardFooter>
                    </form>
                </Form>
            </Card>
        </div>
    )
}
