"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { OrganizationsService } from "@/lib/services/OrganizationsService"
import type { Organization } from "@/lib/models/Organization"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Badge } from "@/components/ui/badge"
import { Building2, Save, RefreshCw, Globe, Phone, Mail, FileText, Users, Calendar } from "lucide-react"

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

const LEGAL_FORMS = ["SA", "SARL", "SAS", "GIE", "EI", "SASU", "Association", "Autre"]
const SERVICE_TYPES = [
    "Commerce", "Industrie", "Services", "Logistique", "Agriculture",
    "Informatique", "Finance", "Santé", "BTP", "Transport", "Autre"
]

function InfoBadge({ label, value }: { label: string; value?: string }) {
    if (!value) return null
    return (
        <div className="flex items-center gap-2 text-sm">
            <span className="text-muted-foreground w-36 flex-shrink-0">{label}</span>
            <span className="font-medium">{value}</span>
        </div>
    )
}

export default function CompanySettingsPage() {
    const [org, setOrg] = useState<Organization | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [flash, setFlash] = useState<{ msg: string; type: 'ok' | 'err' } | null>(null)

    const form = useForm<OrgForm>({
        resolver: zodResolver(orgSchema),
        defaultValues: { name: "" },
    })

    const load = async () => {
        setLoading(true)
        try {
            const orgs = await OrganizationsService.getMyOrganizations()
            const o = orgs?.[0] ?? null
            setOrg(o)
            if (o) {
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
        } catch {
            showFlash("Impossible de charger l'organisation", 'err')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { load() }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const showFlash = (msg: string, type: 'ok' | 'err') => {
        setFlash({ msg, type })
        setTimeout(() => setFlash(null), 3500)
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
            showFlash("Organisation mise à jour avec succès", 'ok')
        } catch (e: any) {
            showFlash(e?.message ?? "Erreur lors de la sauvegarde", 'err')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <p className="text-muted-foreground text-sm">Chargement…</p>
            </div>
        )
    }

    if (!org) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
                <Building2 className="h-10 w-10 text-muted-foreground" />
                <p className="text-muted-foreground text-sm">Aucune organisation trouvée.</p>
            </div>
        )
    }

    return (
        <div className="space-y-6">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight">Organisation</h1>
                    <p className="text-muted-foreground text-sm">Informations légales et profil de votre organisation.</p>
                </div>
                <div className="flex items-center gap-2">
                    {org.active !== undefined && (
                        <Badge variant={org.active ? "default" : "secondary"}>
                            {org.active ? "Active" : "Inactive"}
                        </Badge>
                    )}
                    <Button variant="outline" size="sm" onClick={load} disabled={loading}>
                        <RefreshCw className="h-4 w-4" />
                    </Button>
                </div>
            </div>

            {flash && (
                <p className={`text-sm rounded px-3 py-2 border ${
                    flash.type === 'ok'
                        ? 'text-green-700 bg-green-50 border-green-200'
                        : 'text-red-700 bg-red-50 border-red-200'
                }`}>{flash.msg}</p>
            )}

            {/* Read-only meta */}
            <Card>
                <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                        Identifiant système
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2">
                    <InfoBadge label="Code organisation" value={org.code} />
                    <InfoBadge label="ID" value={org.id} />
                    <InfoBadge label="Créé le" value={org.createdAt ? new Date(org.createdAt).toLocaleDateString('fr-FR') : undefined} />
                    <InfoBadge label="Modifié le" value={org.updatedAt ? new Date(org.updatedAt).toLocaleDateString('fr-FR') : undefined} />
                </CardContent>
            </Card>

            {/* Editable form */}
            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

                    {/* Identité */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                <Building2 className="h-4 w-4" /> Identité
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="name" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nom de l'organisation <span className="text-red-500">*</span></FormLabel>
                                        <FormControl><Input {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="serviceType" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Secteur d'activité</FormLabel>
                                        <Select onValueChange={(v) => field.onChange(v === "__none__" ? "" : v)} value={field.value || "__none__"}>
                                            <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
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
                                        <FormLabel>Forme juridique</FormLabel>
                                        <Select onValueChange={(v) => field.onChange(v === "__none__" ? "" : v)} value={field.value || "__none__"}>
                                            <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                <SelectItem value="__none__">—</SelectItem>
                                                {LEGAL_FORMS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="ceoName" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Directeur Général</FormLabel>
                                        <FormControl><Input placeholder="Nom du DG" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </div>
                            <FormField control={form.control} name="description" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description</FormLabel>
                                    <FormControl><Input placeholder="Brève description de l'activité" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </CardContent>
                    </Card>

                    {/* Contact */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                <Mail className="h-4 w-4" /> Contact & Présence
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="email" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Email de contact</FormLabel>
                                        <FormControl><Input type="email" placeholder="contact@entreprise.com" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="websiteUrl" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Site web</FormLabel>
                                        <FormControl><Input placeholder="https://www.entreprise.com" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </div>
                            <FormField control={form.control} name="socialNetwork" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Réseaux sociaux</FormLabel>
                                    <FormControl><Input placeholder="LinkedIn, Facebook, Twitter…" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </CardContent>
                    </Card>

                    {/* Informations légales */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                <FileText className="h-4 w-4" /> Informations légales & financières
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="businessRegistrationNumber" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>N° Registre du Commerce</FormLabel>
                                        <FormControl><Input placeholder="RC/DLA/2020/B/1234" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="taxNumber" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>NIU / Numéro fiscal</FormLabel>
                                        <FormControl><Input placeholder="M012345678901C" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </div>
                            <div className="grid grid-cols-3 gap-4">
                                <FormField control={form.control} name="capitalShare" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Capital social (XAF)</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="1000000"
                                                value={field.value ?? ""}
                                                onChange={e => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="yearFounded" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Année de création</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="2010"
                                                value={field.value ?? ""}
                                                onChange={e => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="numberOfEmployees" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nb. employés</FormLabel>
                                        <FormControl>
                                            <Input type="number" placeholder="25"
                                                value={field.value ?? ""}
                                                onChange={e => field.onChange(e.target.value ? Number(e.target.value) : undefined)}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )} />
                            </div>
                        </CardContent>
                        <CardFooter className="border-t pt-4 justify-end">
                            <Button type="submit" disabled={saving}>
                                <Save className="mr-2 h-4 w-4" />
                                {saving ? "Enregistrement…" : "Enregistrer"}
                            </Button>
                        </CardFooter>
                    </Card>

                </form>
            </Form>
        </div>
    )
}
