"use client"

import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { BusinessActorsService } from "@/lib/services/BusinessActorsService"
import type { BusinessActor } from "@/lib/models/BusinessActor"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { UserCircle, Save, RefreshCw, FileText, Phone, Globe, MapPin, Building } from "lucide-react"

const actorSchema = z.object({
    name:                z.string().min(2, "Nom requis"),
    niu:                 z.string().optional().or(z.literal("")),
    tradeRegistryNumber: z.string().optional().or(z.literal("")),
    contactPhone:        z.string().optional().or(z.literal("")),
    website:             z.string().optional().or(z.literal("")),
    privateAddress:      z.string().optional().or(z.literal("")),
    businessAddress:     z.string().optional().or(z.literal("")),
    businessProfile:     z.string().optional().or(z.literal("")),
})
type ActorForm = z.infer<typeof actorSchema>

function ReadOnlyField({ label, value, icon: Icon }: { label: string; value?: string; icon?: React.ElementType }) {
    if (!value) return null
    return (
        <div className="flex items-start gap-3 py-2">
            {Icon && <Icon className="h-4 w-4 text-muted-foreground mt-0.5 flex-shrink-0" />}
            <div>
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="text-sm font-medium">{value}</p>
            </div>
        </div>
    )
}

export default function BusinessActorPage() {
    const [actor, setActor] = useState<BusinessActor | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [flash, setFlash] = useState<{ msg: string; type: 'ok' | 'err' } | null>(null)
    const [notFound, setNotFound] = useState(false)

    const form = useForm<ActorForm>({
        resolver: zodResolver(actorSchema),
        defaultValues: { name: "" },
    })

    const showFlash = (msg: string, type: 'ok' | 'err') => {
        setFlash({ msg, type })
        setTimeout(() => setFlash(null), 3500)
    }

    const load = async () => {
        setLoading(true)
        setNotFound(false)
        try {
            const data = await BusinessActorsService.getMyProfile1()
            setActor(data)
            form.reset({
                name:                data.name ?? "",
                niu:                 data.niu ?? "",
                tradeRegistryNumber: data.tradeRegistryNumber ?? "",
                contactPhone:        data.contactPhone ?? "",
                website:             data.website ?? "",
                privateAddress:      data.privateAddress ?? "",
                businessAddress:     data.businessAddress ?? "",
                businessProfile:     data.businessProfile ?? "",
            })
        } catch (e: any) {
            if (e?.status === 404) setNotFound(true)
            else showFlash("Impossible de charger le profil", 'err')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { load() }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const onSubmit = async (values: ActorForm) => {
        setSaving(true)
        try {
            const patch = Object.fromEntries(
                Object.entries(values).filter(([, v]) => v !== "" && v !== undefined)
            )
            const updated = await BusinessActorsService.updateMyProfile(patch as any)
            setActor(updated)
            showFlash("Profil mis à jour avec succès", 'ok')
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

    if (notFound) {
        return (
            <div className="flex flex-col items-center justify-center py-20 gap-3">
                <UserCircle className="h-12 w-12 text-muted-foreground" />
                <p className="text-muted-foreground text-sm">Aucun profil Business Actor créé.</p>
                <p className="text-xs text-muted-foreground">
                    Complétez l'onboarding pour créer votre profil.
                </p>
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight">Mon Profil Professionnel</h1>
                    <p className="text-muted-foreground text-sm">
                        Votre identité en tant que porteur d'activité (Business Actor).
                    </p>
                </div>
                <Button variant="outline" size="sm" onClick={load} disabled={loading}>
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                </Button>
            </div>

            {flash && (
                <p className={`text-sm rounded px-3 py-2 border ${
                    flash.type === 'ok'
                        ? 'text-green-700 bg-green-50 border-green-200'
                        : 'text-red-700 bg-red-50 border-red-200'
                }`}>{flash.msg}</p>
            )}

            {/* Read-only meta */}
            {actor?.id && (
                <Card>
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                            Identifiant système
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="divide-y">
                        <ReadOnlyField label="ID Business Actor" value={actor.id} />
                        <ReadOnlyField label="Business ID" value={actor.businessId} />
                        <ReadOnlyField label="Créé le" value={actor.createdAt ? new Date(actor.createdAt).toLocaleDateString('fr-FR') : undefined} />
                    </CardContent>
                </Card>
            )}

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">

                    {/* Identité */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                <UserCircle className="h-4 w-4" /> Identité
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nom de l'entreprise / Porteur d'activité <span className="text-red-500">*</span></FormLabel>
                                    <FormControl><Input placeholder="Ex: Andegue Consulting" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="businessProfile" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description de l'activité</FormLabel>
                                    <FormControl><Input placeholder="Ex: Conseil en transformation digitale pour les PME" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="contactPhone" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Téléphone professionnel</FormLabel>
                                    <FormControl><Input placeholder="+237 6XX XX XX XX" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="website" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Site web</FormLabel>
                                    <FormControl><Input placeholder="https://www.monentreprise.cm" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </CardContent>
                    </Card>

                    {/* Informations légales */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                <FileText className="h-4 w-4" /> Informations légales
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="niu" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>NIU (DGI)</FormLabel>
                                        <FormControl><Input placeholder="M012345678901C" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="tradeRegistryNumber" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>N° Registre du Commerce</FormLabel>
                                        <FormControl><Input placeholder="RC/DLA/2020/B/1234" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Adresses */}
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-2">
                                <MapPin className="h-4 w-4" /> Adresses
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FormField control={form.control} name="businessAddress" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Siège social / Adresse professionnelle</FormLabel>
                                    <FormControl><Input placeholder="Bonanjo, Douala, Cameroun" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="privateAddress" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Adresse personnelle</FormLabel>
                                    <FormControl><Input placeholder="Bastos, Yaoundé" {...field} /></FormControl>
                                </FormItem>
                            )} />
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
