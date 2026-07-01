"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import type { OrganizationMember } from "@/lib/models/OrganizationMember"
import type { Role } from "@/lib/models/Role"
import type { Agency } from "@/lib/models/Agency"
import {
    EmployeesRolesService,
    formatPersonnelApiError,
} from "@/lib/services/EmployeesRolesService"
import { canManageOrganizationMembers } from "@/lib/personnel/member-access"
import { rolePermissionCodes } from "@/lib/personnel/permissions"
import { FeedbackBanner } from "@/components/personnel/feedback-banner"
import { MemberPhotoUpload, type MemberPhotoValue } from "@/components/personnel/profile-photo-upload"
import { AuthedImage } from "@/components/ui/authed-image"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Pencil, Save, X, Trash2, Loader2 } from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { toast } from "sonner"
import { toBackendFileUri } from "@/lib/display/file-id"

interface UserFormProps {
    employee: OrganizationMember
    roles: Role[]
    agencies: Agency[]
    onUpdate: () => Promise<void>
    onDelete: () => Promise<void>
}

const EMPLOYMENT_TYPES = [
    { value: "FULL_TIME", label: "Temps plein" },
    { value: "PART_TIME", label: "Temps partiel" },
    { value: "CONTRACTOR", label: "Prestataire" },
    { value: "INTERN", label: "Stagiaire" },
]

const editSchema = z.object({
    firstName: z.string().min(2, "Prénom requis"),
    lastName: z.string().min(2, "Nom requis"),
    roleId: z.string().min(1, "Rôle requis"),
    agencyId: z.string().optional(),
    jobTitle: z.string().optional(),
    department: z.string().optional(),
    phoneNumber: z.string().optional(),
    employmentType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACTOR", "INTERN"]).optional().or(z.literal("")),
})

type EditForm = z.infer<typeof editSchema>

function employmentLabel(value?: string) {
    return EMPLOYMENT_TYPES.find((t) => t.value === value)?.label ?? value ?? "—"
}

export function UserForm({ employee, roles, agencies, onUpdate, onDelete }: UserFormProps) {
    const [editing, setEditing] = useState(false)
    const [saving, setSaving] = useState(false)
    const [deleting, setDeleting] = useState(false)
    const [errorMsg, setErrorMsg] = useState<string | null>(null)
    const [photo, setPhoto] = useState<MemberPhotoValue>({
        photoUri: employee.photoUri,
        photoId: employee.photoId,
    })

    const canEdit = canManageOrganizationMembers()
    const selectedRole = roles.find((r) => r.id === employee.roleId)
    const permCount = rolePermissionCodes(selectedRole?.permissions as unknown[])
    const employeeRoles = roles.filter((r) => !r.name?.startsWith("ROLE_TIER_"))

    const form = useForm<EditForm>({
        resolver: zodResolver(editSchema),
        defaultValues: {
            firstName: employee.userFirstName ?? "",
            lastName: employee.userLastName ?? "",
            roleId: employee.roleId ?? "",
            agencyId: employee.agencyId ?? "",
            jobTitle: employee.jobTitle ?? "",
            department: employee.department ?? "",
            phoneNumber: employee.phoneNumber ?? "",
            employmentType: (employee.employmentType as EditForm["employmentType"]) ?? "",
        },
    })

    const initials = `${employee.userFirstName?.charAt(0) ?? ""}${employee.userLastName?.charAt(0) ?? ""}`.toUpperCase() || "?"
    const displayPhoto = employee.photoUri ?? (employee.photoId ? toBackendFileUri(employee.photoId) : undefined)

    const handleSave = async (values: EditForm) => {
        if (!employee.id) return
        setSaving(true)
        setErrorMsg(null)
        try {
            await EmployeesRolesService.updateEmployee(employee.id, {
                firstName: values.firstName,
                lastName: values.lastName,
                roleId: values.roleId,
                agencyId: values.agencyId || undefined,
                jobTitle: values.jobTitle || undefined,
                department: values.department || undefined,
                phoneNumber: values.phoneNumber || undefined,
                employmentType: values.employmentType || undefined,
                photoUri: photo.photoUri,
                photoId: photo.photoId,
            })
            toast.success("Membre mis à jour.")
            setEditing(false)
            await onUpdate()
        } catch (e: unknown) {
            const msg = formatPersonnelApiError(e)
            setErrorMsg(msg)
            toast.error(msg)
        } finally {
            setSaving(false)
        }
    }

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

    const cancelEdit = () => {
        setEditing(false)
        setErrorMsg(null)
        setPhoto({ photoUri: employee.photoUri, photoId: employee.photoId })
        form.reset()
    }

    return (
        <div className="h-full flex flex-col gap-4 overflow-y-auto">
            <Card>
                <CardContent className="pt-5">
                    <div className="flex items-start gap-4">
                        <div className="h-14 w-14 shrink-0 rounded-full overflow-hidden bg-primary/10">
                            <AuthedImage
                                src={displayPhoto}
                                alt={`${employee.userFirstName} ${employee.userLastName}`}
                                className="h-14 w-14"
                                fallback={
                                    <div className="h-14 w-14 flex items-center justify-center text-lg font-bold text-primary">
                                        {initials}
                                    </div>
                                }
                            />
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                                <h2 className="text-lg font-bold">
                                    {employee.userFirstName} {employee.userLastName}
                                </h2>
                                <Badge variant={employee.active ? "default" : "secondary"}>
                                    {employee.active ? "Actif" : "Inactif"}
                                </Badge>
                                {employee.matricule && (
                                    <Badge variant="outline" className="font-mono text-[10px]">
                                        {employee.matricule}
                                    </Badge>
                                )}
                            </div>
                            <p className="text-sm text-muted-foreground">{employee.userEmail}</p>
                            <div className="flex gap-3 text-xs text-muted-foreground mt-1 flex-wrap items-center">
                                {employee.roleName && (
                                    <span>
                                        Rôle: <span className="font-medium text-foreground">{employee.roleName}</span>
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
                                    <span>
                                        Rejoint le {format(new Date(employee.joinedAt), "dd MMM yyyy", { locale: fr })}
                                    </span>
                                )}
                            </div>
                        </div>
                        <div className="flex gap-2 shrink-0">
                            {canEdit && !editing && (
                                <Button type="button" size="sm" variant="outline" onClick={() => setEditing(true)}>
                                    <Pencil className="mr-1 h-3.5 w-3.5" /> Modifier
                                </Button>
                            )}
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
                                        <AlertDialogAction
                                            className="bg-destructive text-destructive-foreground"
                                            onClick={handleDelete}
                                        >
                                            Retirer
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </div>
                    </div>
                    {errorMsg && <FeedbackBanner variant="error" message={errorMsg} className="mt-3" />}
                </CardContent>
            </Card>

            {editing ? (
                <Card>
                    <CardHeader className="pb-2">
                        <p className="text-sm font-semibold">Modifier le membre</p>
                    </CardHeader>
                    <CardContent>
                        <Form {...form}>
                            <form onSubmit={form.handleSubmit(handleSave)} className="space-y-4">
                                <MemberPhotoUpload value={photo} onChange={setPhoto} disabled={saving} />
                                <div className="grid grid-cols-2 gap-3">
                                    <FormField control={form.control} name="firstName" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Prénom</FormLabel>
                                            <FormControl><Input {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="lastName" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nom</FormLabel>
                                            <FormControl><Input {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <FormField control={form.control} name="roleId" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Rôle</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value}>
                                                <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {employeeRoles.filter((r) => r.id).map((r) => (
                                                        <SelectItem key={r.id!} value={r.id!}>{r.name}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="agencyId" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Agence</FormLabel>
                                            <Select
                                                onValueChange={(v) => field.onChange(v === "__none__" ? "" : v)}
                                                value={field.value || "__none__"}
                                            >
                                                <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="__none__">Aucune</SelectItem>
                                                    {agencies.filter((a) => a.id).map((a) => (
                                                        <SelectItem key={a.id!} value={a.id!}>{a.name}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <FormField control={form.control} name="jobTitle" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Poste</FormLabel>
                                            <FormControl><Input {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="department" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Département</FormLabel>
                                            <FormControl><Input {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-2 gap-3">
                                    <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Téléphone</FormLabel>
                                            <FormControl><Input {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="employmentType" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Contrat</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {EMPLOYMENT_TYPES.map((t) => (
                                                        <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                </div>
                                {employee.matricule && (
                                    <p className="text-xs text-muted-foreground">
                                        Matricule (lecture seule) : <span className="font-mono">{employee.matricule}</span>
                                    </p>
                                )}
                                <div className="flex justify-end gap-2 pt-2">
                                    <Button type="button" variant="outline" onClick={cancelEdit} disabled={saving}>
                                        <X className="mr-1 h-4 w-4" /> Annuler
                                    </Button>
                                    <Button type="submit" disabled={saving}>
                                        {saving ? (
                                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Enregistrement…</>
                                        ) : (
                                            <><Save className="mr-1 h-4 w-4" /> Enregistrer</>
                                        )}
                                    </Button>
                                </div>
                            </form>
                        </Form>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardHeader className="pb-2">
                        <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                            Informations
                        </p>
                    </CardHeader>
                    <CardContent className="grid grid-cols-2 gap-3 text-sm">
                        <div>
                            <p className="text-xs text-muted-foreground">Poste</p>
                            <p>{employee.jobTitle || "—"}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Département</p>
                            <p>{employee.department || "—"}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Téléphone</p>
                            <p>{employee.phoneNumber || "—"}</p>
                        </div>
                        <div>
                            <p className="text-xs text-muted-foreground">Contrat</p>
                            <p>{employmentLabel(employee.employmentType)}</p>
                        </div>
                        {!canEdit && (
                            <div className="col-span-2">
                                <FeedbackBanner
                                    variant="info"
                                    message="Vous pouvez consulter ce membre. Seuls les rôles disposant de « organizations:employees:update » ou « organizations:write » peuvent modifier ses informations."
                                />
                            </div>
                        )}
                    </CardContent>
                </Card>
            )}

            <Card className="flex-1">
                <CardHeader className="pb-2">
                    <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                        Droits effectifs
                    </p>
                </CardHeader>
                <CardContent className="space-y-3">
                    {permCount.length > 0 ? (
                        <div className="flex flex-wrap gap-1.5">
                            {permCount.map((code) => (
                                <Badge key={code} variant="secondary" className="text-[10px] font-mono">{code}</Badge>
                            ))}
                        </div>
                    ) : employee.roleId ? (
                        <p className="text-sm text-muted-foreground">
                            Configurez les permissions dans Paramètres → Rôles.
                        </p>
                    ) : (
                        <FeedbackBanner
                            variant="warning"
                            message="Aucun rôle assigné — ce membre n'a aucun droit applicatif."
                        />
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
