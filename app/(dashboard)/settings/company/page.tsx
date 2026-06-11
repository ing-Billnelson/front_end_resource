"use client"

import { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { OrganizationsService } from "@/lib/services/OrganizationsService"
import { FilesService } from "@/lib/services/FilesService"
import type { Organization } from "@/lib/models/Organization"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Building2, Save, RefreshCw, Mail, FileText, Camera, Loader2, Plus, ShieldAlert, AlertTriangle, UserCircle2, ArrowRight } from "lucide-react"
import { useAuthStore, resolveTenantFromJwt } from "@/lib/stores/auth.store"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { BusinessActorsService } from "@/lib/services/BusinessActorsService"

const orgSchema = z.object({
    name:                       z.string().min(2, "Nom requis"),
    serviceType:                z.string().optional().or(z.literal("")),
    email:                      z.string().email("Email invalide").optional().or(z.literal("")),
    description:                z.string().optional(),
    websiteUrl:                 z.string().optional().or(z.literal("")),
    socialNetwork:              z.string().optional().or(z.literal("")),
    legalForm:                  z.string().optional().or(z.literal("")),
    ceoName:                    z.string().optional().or(z.literal("")),
    businessRegistrationNumber: z.string().optional().or(z.literal("")),
    taxNumber:                  z.string().optional().or(z.literal("")),
    yearFounded:                z.number().optional(),
    numberOfEmployees:          z.number().optional(),
    capitalShare:               z.number().optional(),
})
type OrgForm = z.infer<typeof orgSchema>

const createOrgSchema = z.object({
    name:        z.string().min(2, "Nom requis"),
    legalForm:   z.string().optional().or(z.literal("")),
    email:       z.string().email("Email invalide").optional().or(z.literal("")),
    description: z.string().optional(),
})
type CreateOrgForm = z.infer<typeof createOrgSchema>

const LEGAL_FORMS = ["SA", "SARL", "SAS", "GIE", "EI", "SASU", "Association", "Autre"]
const SERVICE_TYPES = [
    "Commerce", "Industrie", "Services", "Logistique", "Agriculture",
    "Informatique", "Finance", "Santé", "BTP", "Transport", "Autre"
]

function InfoBadge({ label, value }: { label: string; value?: string }) {
    if (!value) return null
    return (
        <div className="flex items-center gap-2 text-sm py-1">
            <span className="text-[#5f6368] w-40 flex-shrink-0">{label}</span>
            <span className="font-medium text-[#202124] font-mono text-xs">{value}</span>
        </div>
    )
}

function roleBadgeStyle(roles: string[]): { text: string; color: string } {
    if (roles.some(r => r.includes("ADMIN") || r.includes("OWNER")))
        return { text: "Administrateur / Propriétaire", color: "#e53935" }
    if (roles.some(r => r.includes("MANAGER")))
        return { text: "Manager", color: "#1a73e8" }
    return { text: "Membre", color: "#5f6368" }
}

export default function CompanySettingsPage() {
    const [org, setOrg] = useState<Organization | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [creating, setCreating] = useState(false)
    const [forbidden, setForbidden] = useState(false)
    const [noActor, setNoActor] = useState(false)
    const [uploadingLogo, setUploadingLogo] = useState(false)
    const [previewLogo, setPreviewLogo] = useState<string | null>(null)
    const logoInputRef = useRef<HTMLInputElement>(null)
    const { user, token, tenantId } = useAuthStore()
    const router = useRouter()

    const userRoles = user?.roles ?? []
    const role = roleBadgeStyle(userRoles)

    // All fields need explicit defaults to avoid uncontrolled→controlled React warnings
    const form = useForm<OrgForm>({
        resolver: zodResolver(orgSchema),
        defaultValues: {
            name: "", serviceType: "", email: "", description: "",
            websiteUrl: "", socialNetwork: "", legalForm: "", ceoName: "",
            businessRegistrationNumber: "", taxNumber: "",
            yearFounded: undefined, numberOfEmployees: undefined, capitalShare: undefined,
        },
    })

    const createForm = useForm<CreateOrgForm>({
        resolver: zodResolver(createOrgSchema),
        // Pre-fill from the company name collected during registration (if available)
        defaultValues: { name: user?.pendingOrgName ?? "", legalForm: "", email: "", description: "" },
    })

    const load = async () => {
        setLoading(true)
        setForbidden(false)
        setNoActor(false)
        // Ensure tenantId is in the store before making API calls
        if (!useAuthStore.getState().tenantId) resolveTenantFromJwt()
        try {
            // Check Business Actor first — org creation requires it
            try {
                await BusinessActorsService.getMyProfile1()
            } catch (e: any) {
                const status = e?.status ?? e?.response?.status
                const code = e?.body?.errorCode ?? e?.errorCode
                if (status === 404 || code === "BUSINESS_ACTOR_NOT_FOUND" || code === "NOT_FOUND") {
                    setNoActor(true)
                    return // can't load orgs without BA either
                }
            }

            const orgs = await OrganizationsService.getMyOrganizations()
            const o = orgs?.[0] ?? null
            setOrg(o)
            if (o) {
                setPreviewLogo((o as any).logoUri ?? null)
                form.reset({
                    name:                       o.name ?? "",
                    serviceType:                o.serviceType ?? "",
                    email:                      o.email ?? "",
                    description:                o.description ?? "",
                    websiteUrl:                 o.websiteUrl ?? "",
                    socialNetwork:              o.socialNetwork ?? "",
                    legalForm:                  o.legalForm ?? "",
                    ceoName:                    o.ceoName ?? "",
                    businessRegistrationNumber: o.businessRegistrationNumber ?? "",
                    taxNumber:                  o.taxNumber ?? "",
                    yearFounded:                o.yearFounded,
                    numberOfEmployees:          o.numberOfEmployees,
                    capitalShare:               o.capitalShare,
                })
            }
        } catch (e: any) {
            const isForbidden =
                e?.status === 403 ||
                e?.body?.errorCode === "FORBIDDEN" ||
                e?.response?.status === 403
            if (isForbidden) {
                setForbidden(true)
            } else {
                toast.error("Impossible de charger l'organisation")
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { load() }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const handleCreate = async (values: CreateOrgForm) => {
        setCreating(true)
        try {
            const patch = Object.fromEntries(
                Object.entries(values).filter(([, v]) => v !== "" && v !== undefined)
            )
            const created = await OrganizationsService.createOrganization({
                ...patch,
                organizationType: "PRIVATE_COMPANY",
            })
            setOrg(created)
            // Update auth store with new org id
            if (user && token && created?.id) {
                useAuthStore.getState().setOrganizationId(created.id)
            }
            toast.success("Organisation créée avec succès !")
        } catch (e: any) {
            const code = e?.body?.errorCode ?? e?.errorCode
            if (code === "BUSINESS_ACTOR_NOT_FOUND") {
                setNoActor(true)
                toast.error("Vous devez d'abord créer votre profil Business Actor.")
            } else if (e?.status === 403 || code === "FORBIDDEN") {
                setForbidden(true)
            } else {
                toast.error(e?.body?.message ?? e?.message ?? "Erreur lors de la création")
            }
        } finally {
            setCreating(false)
        }
    }

    const handleLogoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file || !org?.id) return
        setUploadingLogo(true)
        try {
            const result = await FilesService.uploadFile({ file })
            const uri: string = result?.url ?? result?.uri ?? result?.fileUrl ?? result?.id ?? ""
            if (!uri) throw new Error("URL de fichier manquante")
            await OrganizationsService.updateOrganization(org.id, { logoUri: uri } as any)
            setPreviewLogo(uri)
            if (user && token) {
                useAuthStore.getState().setAuth(token, { ...user, orgLogoUri: uri }, tenantId ?? undefined)
            }
            toast.success("Logo mis à jour")
        } catch (e: any) {
            toast.error(e?.message ?? "Erreur lors de l'upload")
        } finally {
            setUploadingLogo(false)
            if (logoInputRef.current) logoInputRef.current.value = ""
        }
    }

    const onSubmit = async (values: OrgForm) => {
        if (!org?.id) return
        setSaving(true)
        try {
            const patch = Object.fromEntries(
                Object.entries(values).filter(([, v]) => v !== "" && v !== undefined && v !== null)
            )
            const updated = await OrganizationsService.updateOrganization(org.id, patch as any)
            setOrg(updated)
            toast.success("Organisation mise à jour")
        } catch (e: any) {
            toast.error(e?.message ?? "Erreur lors de la sauvegarde")
        } finally {
            setSaving(false)
        }
    }

    const orgInitials = org?.name
        ? org.name.split(" ").map(w => w[0]).join("").toUpperCase().slice(0, 2)
        : "?"

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="h-6 w-6 animate-spin text-[#1a73e8]" />
            </div>
        )
    }

    // ── Access denied: stale session or no org membership ────────────────────
    if (forbidden) {
        return (
            <div className="max-w-2xl space-y-4">
                <div className="flex items-start gap-4 bg-[#fce8e6] border border-[#ea4335]/30 rounded-xl p-5">
                    <AlertTriangle className="h-6 w-6 text-[#ea4335] flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="font-medium text-[#c5221f]">Accès refusé</p>
                        <p className="text-sm text-[#c5221f]/80 mt-1">
                            Votre session ne vous donne pas accès à cette organisation.
                            Cela peut arriver si votre session est expirée ou si vous n'êtes pas encore membre d'une organisation.
                        </p>
                        <div className="mt-3 flex gap-2">
                            <Button size="sm" variant="outline"
                                className="border-[#ea4335] text-[#c5221f] hover:bg-[#ea4335]/10"
                                onClick={load}>
                                <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Réessayer
                            </Button>
                            <Button size="sm" asChild className="bg-[#ea4335] hover:bg-[#c5221f] text-white">
                                <a href="/portal/login">Se reconnecter</a>
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    // ── No Business Actor: must create BA before org ──────────────────────────
    if (noActor) {
        return (
            <div className="max-w-2xl space-y-4">
                <div>
                    <h2 className="text-xl font-medium text-[#202124]">Organisation</h2>
                    <p className="text-sm text-[#5f6368] mt-0.5">
                        Une étape préalable est nécessaire avant de créer votre organisation.
                    </p>
                </div>
                <div className="bg-[#fef7e0] border border-[#f29900]/40 rounded-xl p-5 space-y-3">
                    <div className="flex items-start gap-3">
                        <UserCircle2 className="h-6 w-6 text-[#f29900] flex-shrink-0 mt-0.5" />
                        <div>
                            <p className="font-medium text-[#202124]">Profil Business Actor requis</p>
                            <p className="text-sm text-[#5f6368] mt-1">
                                Le backend exige qu'un profil <strong>Business Actor</strong> (votre identité
                                professionnelle légale) soit créé avant de pouvoir enregistrer une organisation.
                                C'est votre profil en tant qu'entité commerciale — distinct du compte utilisateur.
                            </p>
                        </div>
                    </div>
                    <div className="flex gap-2 pt-1">
                        <Button size="sm" variant="outline"
                            className="border-[#dadce0]"
                            onClick={load}>
                            <RefreshCw className="h-3.5 w-3.5 mr-1.5" /> Vérifier à nouveau
                        </Button>
                        <Button size="sm"
                            className="bg-[#f29900] hover:bg-[#e08900] text-white"
                            onClick={() => router.push("/settings/business-actor")}>
                            Créer mon profil Business Actor <ArrowRight className="h-3.5 w-3.5 ml-1.5" />
                        </Button>
                    </div>
                </div>
            </div>
        )
    }

    // ── No org: show creation form ────────────────────────────────────────────
    if (!org) {
        return (
            <div className="space-y-4 max-w-2xl">
                <div>
                    <h2 className="text-xl font-medium text-[#202124]">Organisation</h2>
                    <p className="text-sm text-[#5f6368] mt-0.5">
                        Vous n'avez pas encore d'organisation. Créez-en une pour commencer.
                    </p>
                </div>

                {/* Role indicator */}
                <div className="flex items-center gap-2 bg-white rounded-xl border border-[#dadce0] px-4 py-3">
                    <ShieldAlert className="h-4 w-4" style={{ color: role.color }} />
                    <span className="text-sm" style={{ color: role.color }}>
                        Votre rôle actuel : <strong>{role.text}</strong>
                    </span>
                </div>

                <Card className="border-[#dadce0]">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-[#5f6368] uppercase tracking-wider flex items-center gap-2">
                            <Plus className="h-4 w-4" /> Créer votre organisation
                        </CardTitle>
                    </CardHeader>
                    <Form {...createForm}>
                        <form onSubmit={createForm.handleSubmit(handleCreate)}>
                            <CardContent className="space-y-4">
                                <FormField control={createForm.control} name="name" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Nom de l'organisation <span className="text-[#ea4335]">*</span></FormLabel>
                                        <FormControl>
                                            <Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="Ex: Andegue Consulting SARL" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={createForm.control} name="legalForm" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Forme juridique</FormLabel>
                                        <Select onValueChange={(v) => field.onChange(v === "__none__" ? "" : v)} value={field.value || "__none__"}>
                                            <FormControl>
                                                <SelectTrigger className="border-[#dadce0]">
                                                    <SelectValue placeholder="Sélectionner" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                <SelectItem value="__none__">—</SelectItem>
                                                {LEGAL_FORMS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                                <FormField control={createForm.control} name="email" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Email de contact</FormLabel>
                                        <FormControl>
                                            <Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" type="email" placeholder="contact@entreprise.com" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={createForm.control} name="description" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Description (optionnelle)</FormLabel>
                                        <FormControl>
                                            <Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="Décrivez votre activité en quelques mots" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )} />
                            </CardContent>
                            <CardFooter className="border-t border-[#f1f3f4] pt-4 justify-end">
                                <Button
                                    type="submit"
                                    disabled={creating}
                                    className="bg-[#1a73e8] hover:bg-[#1557b0] text-white"
                                >
                                    {creating
                                        ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Création…</>
                                        : <><Building2 className="h-4 w-4 mr-2" />Créer l'organisation</>
                                    }
                                </Button>
                            </CardFooter>
                        </form>
                    </Form>
                </Card>
            </div>
        )
    }

    // ── Org exists: show edit form ────────────────────────────────────────────
    return (
        <div className="space-y-4 max-w-3xl">
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-xl font-medium text-[#202124]">Organisation</h2>
                    <p className="text-sm text-[#5f6368] mt-0.5">Informations légales et profil de votre organisation.</p>
                </div>
                <div className="flex items-center gap-2">
                    {org.active !== undefined && (
                        <Badge className="bg-[#e6f4ea] text-[#34a853] border-none">
                            {org.active ? "Active" : "Inactive"}
                        </Badge>
                    )}
                    <div
                        className="text-xs font-medium px-2 py-1 rounded-full"
                        style={{ backgroundColor: role.color + "1a", color: role.color }}
                    >
                        {role.text}
                    </div>
                    <Button variant="ghost" size="sm" onClick={load} disabled={loading}
                        className="text-[#1a73e8] hover:bg-[#e8f0fe]">
                        <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                    </Button>
                </div>
            </div>

            {/* Logo */}
            <Card className="border-[#dadce0]">
                <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-[#5f6368] uppercase tracking-wider flex items-center gap-2">
                        <Building2 className="h-4 w-4" /> Logo de l'organisation
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-6">
                        <div className="relative flex-shrink-0">
                            {previewLogo ? (
                                <img src={previewLogo} alt={org.name}
                                    className="w-24 h-24 rounded-2xl object-contain border border-[#dadce0] p-2 bg-white" />
                            ) : (
                                <div className="w-24 h-24 rounded-2xl bg-[#1a73e8] flex items-center justify-center ring-2 ring-[#e8f0fe]">
                                    <span className="text-white text-3xl font-medium">{orgInitials}</span>
                                </div>
                            )}
                            {uploadingLogo && (
                                <div className="absolute inset-0 rounded-2xl bg-black/40 flex items-center justify-center">
                                    <Loader2 className="h-6 w-6 animate-spin text-white" />
                                </div>
                            )}
                        </div>
                        <div className="space-y-2">
                            <p className="text-sm text-[#202124] font-medium">{org.name}</p>
                            <p className="text-xs text-[#5f6368]">PNG, SVG ou JPG recommandé · Max 5 Mo</p>
                            <Button type="button" variant="outline" size="sm"
                                className="border-[#dadce0] text-[#1a73e8] hover:bg-[#e8f0fe]"
                                onClick={() => logoInputRef.current?.click()}
                                disabled={uploadingLogo}>
                                <Camera className="h-4 w-4 mr-2" />Changer le logo
                            </Button>
                            <input ref={logoInputRef} type="file" accept="image/*" className="hidden"
                                onChange={handleLogoChange} />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* ID système */}
            <Card className="border-[#dadce0]">
                <CardHeader className="pb-3">
                    <CardTitle className="text-xs font-medium text-[#5f6368] uppercase tracking-wider">
                        Identifiant système
                    </CardTitle>
                </CardHeader>
                <CardContent className="divide-y divide-[#f1f3f4]">
                    <InfoBadge label="Code organisation" value={org.code} />
                    <InfoBadge label="ID" value={org.id} />
                    <InfoBadge label="Créé le" value={org.createdAt ? new Date(org.createdAt).toLocaleDateString('fr-FR') : undefined} />
                    <InfoBadge label="Modifié le" value={org.updatedAt ? new Date(org.updatedAt).toLocaleDateString('fr-FR') : undefined} />
                </CardContent>
            </Card>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <Card className="border-[#dadce0]">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-[#5f6368] uppercase tracking-wider flex items-center gap-2">
                                <Building2 className="h-4 w-4" /> Identité
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="name" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Nom de l'organisation <span className="text-[#ea4335]">*</span></FormLabel>
                                        <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="serviceType" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Secteur d'activité</FormLabel>
                                        <Select onValueChange={(v) => field.onChange(v === "__none__" ? "" : v)} value={field.value || "__none__"}>
                                            <FormControl><SelectTrigger className="border-[#dadce0]"><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                <SelectItem value="__none__">—</SelectItem>
                                                {SERVICE_TYPES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="legalForm" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Forme juridique</FormLabel>
                                        <Select onValueChange={(v) => field.onChange(v === "__none__" ? "" : v)} value={field.value || "__none__"}>
                                            <FormControl><SelectTrigger className="border-[#dadce0]"><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                <SelectItem value="__none__">—</SelectItem>
                                                {LEGAL_FORMS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="ceoName" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Directeur Général</FormLabel>
                                        <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="Nom du DG" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </div>
                            <FormField control={form.control} name="description" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#202124]">Description</FormLabel>
                                    <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="Brève description" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </CardContent>
                    </Card>

                    <Card className="border-[#dadce0]">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-[#5f6368] uppercase tracking-wider flex items-center gap-2">
                                <Mail className="h-4 w-4" /> Contact & Présence
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="email" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Email de contact</FormLabel>
                                        <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" type="email" placeholder="contact@entreprise.com" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="websiteUrl" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Site web</FormLabel>
                                        <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="https://www.entreprise.com" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </div>
                            <FormField control={form.control} name="socialNetwork" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#202124]">Réseaux sociaux</FormLabel>
                                    <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="LinkedIn, Facebook…" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </CardContent>
                    </Card>

                    <Card className="border-[#dadce0]">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-[#5f6368] uppercase tracking-wider flex items-center gap-2">
                                <FileText className="h-4 w-4" /> Informations légales & financières
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="businessRegistrationNumber" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">N° Registre du Commerce</FormLabel>
                                        <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="RC/DLA/2020/B/1234" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="taxNumber" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">NIU / Numéro fiscal</FormLabel>
                                        <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="M012345678901C" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <FormField control={form.control} name="capitalShare" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Capital (XAF)</FormLabel>
                                        <FormControl>
                                            <Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" type="number" placeholder="1000000"
                                                value={field.value ?? ""}
                                                onChange={e => field.onChange(e.target.value ? Number(e.target.value) : undefined)} />
                                        </FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="yearFounded" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Année création</FormLabel>
                                        <FormControl>
                                            <Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" type="number" placeholder="2010"
                                                value={field.value ?? ""}
                                                onChange={e => field.onChange(e.target.value ? Number(e.target.value) : undefined)} />
                                        </FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="numberOfEmployees" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Nb. employés</FormLabel>
                                        <FormControl>
                                            <Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" type="number" placeholder="25"
                                                value={field.value ?? ""}
                                                onChange={e => field.onChange(e.target.value ? Number(e.target.value) : undefined)} />
                                        </FormControl>
                                    </FormItem>
                                )} />
                            </div>
                        </CardContent>
                        <CardFooter className="border-t border-[#f1f3f4] pt-4 justify-end">
                            <Button type="submit" disabled={saving} className="bg-[#1a73e8] hover:bg-[#1557b0] text-white">
                                {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
                                {saving ? "Enregistrement…" : "Enregistrer"}
                            </Button>
                        </CardFooter>
                    </Card>
                </form>
            </Form>
        </div>
    )
}
