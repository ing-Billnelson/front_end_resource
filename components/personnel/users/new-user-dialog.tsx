"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import type { Role } from "@/lib/models/Role"
import type { Agency } from "@/lib/models/Agency"
import {
    EmployeesRolesService,
    type InviteEmployeeRequest,
    type CreateEmployeeRequest,
    formatPersonnelApiError,
} from "@/lib/services/EmployeesRolesService"
import { FeedbackBanner } from "@/components/personnel/feedback-banner"
import { MemberPhotoUpload, type MemberPhotoValue } from "@/components/personnel/profile-photo-upload"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Mail, UserPlus, Loader2, Info } from "lucide-react"
import { toast } from "sonner"

interface Props {
    isOpen: boolean
    onClose: () => void
    roles: Role[]
    agencies: Agency[]
    onSuccess: (created?: { matricule?: string; name?: string }) => void
}

const baseSchema = z.object({
    firstName: z.string().min(2, "Prénom requis (2 car. min)"),
    lastName: z.string().min(2, "Nom requis (2 car. min)"),
    email: z.string().email("Email invalide"),
    roleId: z.string().min(1, "Rôle requis"),
    agencyId: z.string().optional(),
    jobTitle: z.string().optional(),
    department: z.string().optional(),
    phoneNumber: z.string().optional(),
    employmentType: z.enum(["FULL_TIME", "PART_TIME", "CONTRACTOR", "INTERN"]).optional().or(z.literal("")),
})

const inviteSchema = baseSchema
const directSchema = baseSchema.extend({
    password: z.string().min(8, "8 caractères minimum"),
    confirmPassword: z.string(),
}).refine((d) => d.password === d.confirmPassword, {
    message: "Les mots de passe ne correspondent pas",
    path: ["confirmPassword"],
})

type InviteForm = z.infer<typeof inviteSchema>
type DirectForm = z.infer<typeof directSchema>

const EMPLOYMENT_TYPES = [
    { value: "FULL_TIME", label: "Temps plein" },
    { value: "PART_TIME", label: "Temps partiel" },
    { value: "CONTRACTOR", label: "Prestataire" },
    { value: "INTERN", label: "Stagiaire" },
]

function SharedFields({
    form,
    roles,
    agencies,
    photo,
    onPhotoChange,
    submitting,
}: {
    form: any
    roles: Role[]
    agencies: Agency[]
    photo: MemberPhotoValue
    onPhotoChange: (value: MemberPhotoValue) => void
    submitting: boolean
}) {
    return (
        <>
            <MemberPhotoUpload value={photo} onChange={onPhotoChange} disabled={submitting} />
            <div className="grid grid-cols-2 gap-3">
                <FormField control={form.control} name="firstName" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Prénom <span className="text-red-500">*</span></FormLabel>
                        <FormControl><Input placeholder="Ex: Paul" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField control={form.control} name="lastName" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Nom <span className="text-red-500">*</span></FormLabel>
                        <FormControl><Input placeholder="Ex: Essomba" {...field} /></FormControl>
                        <FormMessage />
                    </FormItem>
                )} />
            </div>
            <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                    <FormLabel>Email professionnel <span className="text-red-500">*</span></FormLabel>
                    <FormControl><Input type="email" placeholder="paul.essomba@entreprise.cm" {...field} /></FormControl>
                    <FormMessage />
                </FormItem>
            )} />
            <div className="grid grid-cols-2 gap-3">
                <FormField control={form.control} name="roleId" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Rôle <span className="text-red-500">*</span></FormLabel>
                        <Select onValueChange={field.onChange} value={field.value}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Choisir un rôle" /></SelectTrigger></FormControl>
                            <SelectContent>
                                {roles.filter((r) => r.id).map((r) => (
                                    <SelectItem key={r.id!} value={r.id!}>{r.name}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                        <FormMessage />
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
                        <FormLabel>Poste / Titre</FormLabel>
                        <FormControl><Input placeholder="Ex: Comptable" {...field} /></FormControl>
                    </FormItem>
                )} />
                <FormField control={form.control} name="department" render={({ field }) => (
                    <FormItem>
                        <FormLabel>Département</FormLabel>
                        <FormControl><Input placeholder="Ex: Finance" {...field} /></FormControl>
                    </FormItem>
                )} />
            </div>
            <div className="grid grid-cols-2 gap-3">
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
                                {EMPLOYMENT_TYPES.map((t) => (
                                    <SelectItem key={t.value} value={t.value}>{t.label}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </FormItem>
                )} />
            </div>
            <div className="flex items-start gap-2 rounded-lg border border-dashed bg-muted/40 p-3 text-xs text-muted-foreground">
                <Info className="h-4 w-4 shrink-0 mt-0.5" />
                <span>Le matricule employé est généré automatiquement par le serveur à la création (ex. EMP000042).</span>
            </div>
        </>
    )
}

function buildPayload<T extends InviteForm>(
    values: T,
    photo: MemberPhotoValue,
): InviteEmployeeRequest {
    return {
        firstName: values.firstName,
        lastName: values.lastName,
        email: values.email,
        roleId: values.roleId,
        ...(values.agencyId && { agencyId: values.agencyId }),
        ...(values.jobTitle && { jobTitle: values.jobTitle }),
        ...(values.department && { department: values.department }),
        ...(values.phoneNumber && { phoneNumber: values.phoneNumber }),
        ...(values.employmentType && {
            employmentType: values.employmentType as InviteEmployeeRequest["employmentType"],
        }),
        ...(photo.photoUri && { photoUri: photo.photoUri }),
        ...(photo.photoId && { photoId: photo.photoId }),
    }
}

export function NewUserDialog({ isOpen, onClose, roles, agencies, onSuccess }: Props) {
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [successMsg, setSuccessMsg] = useState<string | null>(null)
    const [photo, setPhoto] = useState<MemberPhotoValue>({})

    const inviteForm = useForm<InviteForm>({
        resolver: zodResolver(inviteSchema),
        defaultValues: {
            firstName: "", lastName: "", email: "", roleId: "", agencyId: "",
            jobTitle: "", department: "", phoneNumber: "", employmentType: "",
        },
    })

    const directForm = useForm<DirectForm>({
        resolver: zodResolver(directSchema),
        defaultValues: {
            firstName: "", lastName: "", email: "", roleId: "", agencyId: "",
            jobTitle: "", department: "", phoneNumber: "", employmentType: "",
            password: "", confirmPassword: "",
        },
    })

    const employeeRoles = roles.filter((r) => !r.name?.startsWith("ROLE_TIER_"))

    const resetAll = () => {
        inviteForm.reset()
        directForm.reset()
        setPhoto({})
        setError(null)
        setSuccessMsg(null)
    }

    const handleInvite = async (values: InviteForm) => {
        setSubmitting(true)
        setError(null)
        setSuccessMsg(null)
        try {
            const created = await EmployeesRolesService.inviteEmployee(buildPayload(values, photo))
            const matricule = created?.matricule ?? created?.data?.matricule
            const name = `${values.firstName} ${values.lastName}`
            const msg = matricule
                ? `${name} invité — matricule ${matricule}.`
                : `${name} invité avec succès.`
            setSuccessMsg(msg)
            toast.success(msg)
            resetAll()
            onSuccess({ matricule, name })
        } catch (e: unknown) {
            const msg = formatPersonnelApiError(e)
            setError(msg)
            toast.error(msg)
        } finally {
            setSubmitting(false)
        }
    }

    const handleDirect = async (values: DirectForm) => {
        setSubmitting(true)
        setError(null)
        setSuccessMsg(null)
        try {
            const body: CreateEmployeeRequest = {
                ...buildPayload(values, photo),
                password: values.password,
            }
            const created = await EmployeesRolesService.createEmployee(body)
            const matricule = created?.matricule ?? created?.data?.matricule
            const name = `${values.firstName} ${values.lastName}`
            const msg = matricule
                ? `${name} créé — matricule ${matricule}.`
                : `${name} créé avec succès.`
            setSuccessMsg(msg)
            toast.success(msg)
            resetAll()
            onSuccess({ matricule, name })
        } catch (e: unknown) {
            const msg = formatPersonnelApiError(e)
            setError(msg)
            toast.error(msg)
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => { if (!open) { resetAll(); onClose() } }}>
            <DialogContent className="sm:max-w-[560px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>Ajouter un membre</DialogTitle>
                    <DialogDescription>
                        Renseignez les informations du collaborateur. Le matricule et la photo sont gérés côté serveur.
                    </DialogDescription>
                </DialogHeader>

                {error && <FeedbackBanner variant="error" message={error} />}
                {successMsg && <FeedbackBanner variant="success" message={successMsg} />}

                <Tabs defaultValue="invite">
                    <TabsList className="w-full">
                        <TabsTrigger value="invite" className="flex-1">
                            <Mail className="mr-2 h-4 w-4" /> Invitation par email
                        </TabsTrigger>
                        <TabsTrigger value="direct" className="flex-1">
                            <UserPlus className="mr-2 h-4 w-4" /> Création directe
                        </TabsTrigger>
                    </TabsList>

                    <TabsContent value="invite">
                        <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-xs text-blue-800 mb-4">
                            Un email contenant les identifiants de connexion sera envoyé automatiquement au collaborateur.
                        </div>
                        <Form {...inviteForm}>
                            <form onSubmit={inviteForm.handleSubmit(handleInvite)} className="space-y-3">
                                <SharedFields
                                    form={inviteForm}
                                    roles={employeeRoles}
                                    agencies={agencies}
                                    photo={photo}
                                    onPhotoChange={setPhoto}
                                    submitting={submitting}
                                />
                                <DialogFooter className="pt-2">
                                    <Button type="button" variant="outline" onClick={onClose} disabled={submitting}>
                                        Annuler
                                    </Button>
                                    <Button type="submit" disabled={submitting}>
                                        {submitting ? (
                                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Envoi…</>
                                        ) : "Envoyer l'invitation"}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </Form>
                    </TabsContent>

                    <TabsContent value="direct">
                        <Form {...directForm}>
                            <form onSubmit={directForm.handleSubmit(handleDirect)} className="space-y-3">
                                <SharedFields
                                    form={directForm}
                                    roles={employeeRoles}
                                    agencies={agencies}
                                    photo={photo}
                                    onPhotoChange={setPhoto}
                                    submitting={submitting}
                                />
                                <div className="grid grid-cols-2 gap-3 pt-1 border-t">
                                    <FormField control={directForm.control} name="password" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Mot de passe <span className="text-red-500">*</span></FormLabel>
                                            <FormControl><Input type="password" autoComplete="new-password" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={directForm.control} name="confirmPassword" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Confirmer</FormLabel>
                                            <FormControl><Input type="password" autoComplete="new-password" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>
                                <DialogFooter className="pt-2">
                                    <Button type="button" variant="outline" onClick={onClose} disabled={submitting}>
                                        Annuler
                                    </Button>
                                    <Button type="submit" disabled={submitting}>
                                        {submitting ? (
                                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Création…</>
                                        ) : "Créer le membre"}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </Form>
                    </TabsContent>
                </Tabs>
            </DialogContent>
        </Dialog>
    )
}
