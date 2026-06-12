"use client"

import { useEffect, useRef, useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { BusinessActorsService } from "@/lib/services/BusinessActorsService"
import { FilesService } from "@/lib/services/FilesService"
import type { BusinessActor } from "@/lib/models/BusinessActor"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { UserCircle, Save, RefreshCw, FileText, MapPin, Camera, Loader2, Plus, Info, AlertTriangle } from "lucide-react"
import { useAuthStore } from "@/lib/stores/auth.store"
import { AuthService } from "@/lib/services/AuthService"
import { toast } from "sonner"

// ── Schemas ──────────────────────────────────────────────────────────────────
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

const createActorSchema = z.object({
    name:           z.string().min(2, "Nom requis"),
    contactPhone:   z.string().optional().or(z.literal("")),
    businessProfile:z.string().optional().or(z.literal("")),
    niu:            z.string().optional().or(z.literal("")),
})
type CreateActorForm = z.infer<typeof createActorSchema>

// ── Read-only field ───────────────────────────────────────────────────────────
function ReadOnlyField({ label, value, icon: Icon }: { label: string; value?: string; icon?: React.ElementType }) {
    if (!value) return null
    return (
        <div className="flex items-start gap-3 py-2">
            {Icon && <Icon className="h-4 w-4 text-[#5f6368] mt-0.5 flex-shrink-0" />}
            <div>
                <p className="text-xs text-[#5f6368]">{label}</p>
                <p className="text-sm font-medium text-[#202124]">{value}</p>
            </div>
        </div>
    )
}

export default function BusinessActorPage() {
    const [actor, setActor] = useState<BusinessActor | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [creating, setCreating] = useState(false)
    const [notFound, setNotFound] = useState(false)
    const [loadError, setLoadError] = useState<string | null>(null)
    const [sessionBroken, setSessionBroken] = useState(false)
    const [uploadingPhoto, setUploadingPhoto] = useState(false)
    const [previewPhoto, setPreviewPhoto] = useState<string | null>(null)
    const photoInputRef = useRef<HTMLInputElement>(null)
    const { user, token, tenantId } = useAuthStore()

    const form = useForm<ActorForm>({
        resolver: zodResolver(actorSchema),
        defaultValues: {
            name: "", niu: "", tradeRegistryNumber: "", contactPhone: "",
            website: "", privateAddress: "", businessAddress: "", businessProfile: "",
        },
    })

    const createForm = useForm<CreateActorForm>({
        resolver: zodResolver(createActorSchema),
        defaultValues: { name: "", contactPhone: "", businessProfile: "", niu: "" },
    })

    const load = async () => {
        setLoading(true)
        setNotFound(false)
        setLoadError(null)
        setSessionBroken(false)
        const ok = await AuthService.bootstrapSession()
        if (!ok) {
            setSessionBroken(true)
            setLoading(false)
            return
        }
        try {
            const data = await BusinessActorsService.getMyProfile1()
            setActor(data)
            setPreviewPhoto((data as any).photoUri ?? user?.photoUri ?? null)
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
            const status = e?.status ?? e?.response?.status
            const code = e?.body?.errorCode ?? e?.errorCode
            if (status === 404 || code === "BUSINESS_ACTOR_NOT_FOUND" || code === "NOT_FOUND") {
                setNotFound(true)
            } else {
                const msg = e?.body?.message ?? e?.message ?? "Erreur de chargement"
                setLoadError(msg)
            }
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        load()
        if (user?.photoUri) setPreviewPhoto(user.photoUri)
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const handleCreate = async (values: CreateActorForm) => {
        setCreating(true)
        // Refresh session before submitting — ensures X-Tenant-Id is in headers
        await AuthService.bootstrapSession()
        try {
            const patch = Object.fromEntries(
                Object.entries(values).filter(([, v]) => v !== "" && v !== undefined)
            )
            const created = await BusinessActorsService.onboard(patch)
            setActor(created)
            setNotFound(false)
            if (user && token && created?.id) {
                useAuthStore.getState().setAuth(token, { ...user, businessActorId: created.id }, tenantId ?? undefined)
            }
            toast.success("Profil Business Actor créé avec succès !")
        } catch (e: any) {
            const status = e?.status ?? e?.response?.status
            const code = e?.body?.errorCode ?? e?.errorCode
            const msg = e?.body?.message ?? e?.message ?? "Erreur"
            if (status === 403 || code === "FORBIDDEN") {
                toast.error("Session expirée — déconnectez-vous puis reconnectez-vous pour créer votre profil.")
            } else if (status === 409 || code === "ALREADY_EXISTS" || code === "CONFLICT") {
                // BA already exists — just reload
                load()
            } else {
                toast.error(msg)
            }
        } finally {
            setCreating(false)
        }
    }

    const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (!file) return
        setUploadingPhoto(true)
        try {
            const result = await FilesService.uploadFile({ file })
            const uri: string = result?.url ?? result?.uri ?? result?.fileUrl ?? result?.id ?? ""
            if (!uri) throw new Error("URL de fichier manquante")
            await BusinessActorsService.updateMyProfile({ photoUri: uri } as any)
            setPreviewPhoto(uri)
            if (user && token) {
                useAuthStore.getState().setAuth(token, { ...user, photoUri: uri }, tenantId ?? undefined)
            }
            toast.success("Photo mise à jour")
        } catch (e: any) {
            toast.error(e?.message ?? "Erreur lors de l'upload")
        } finally {
            setUploadingPhoto(false)
            if (photoInputRef.current) photoInputRef.current.value = ""
        }
    }

    const onSubmit = async (values: ActorForm) => {
        setSaving(true)
        try {
            const patch = Object.fromEntries(
                Object.entries(values).filter(([, v]) => v !== "" && v !== undefined)
            )
            const updated = await BusinessActorsService.updateMyProfile(patch as any)
            setActor(updated)
            toast.success("Profil mis à jour")
        } catch (e: any) {
            toast.error(e?.message ?? "Erreur lors de la sauvegarde")
        } finally {
            setSaving(false)
        }
    }

    const displayName = user
        ? [user.firstName, user.lastName].filter(Boolean).join(" ") || user.email
        : actor?.name ?? "?"
    const initials = displayName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2) || "?"

    if (loading) {
        return (
            <div className="flex items-center justify-center py-20">
                <Loader2 className="h-6 w-6 animate-spin text-[#1a73e8]" />
            </div>
        )
    }

    // ── Session broken: tenantId unrecoverable ────────────────────────────────
    if (sessionBroken) {
        return (
            <div className="max-w-xl space-y-4">
                <h2 className="text-xl font-medium text-[#202124]">Mon Profil Professionnel</h2>
                <div className="bg-[#fce8e6] border border-[#ea4335]/30 rounded-xl p-5 flex items-start gap-4">
                    <AlertTriangle className="h-6 w-6 text-[#ea4335] flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="font-medium text-[#c5221f]">Session incomplète</p>
                        <p className="text-sm text-[#c5221f]/80 mt-1">
                            Votre session ne contient pas l'identifiant tenant nécessaire pour accéder à vos données.
                            Cela arrive après une inscription sans reconnexion.
                        </p>
                        <p className="text-sm text-[#5f6368] mt-2">
                            Déconnectez-vous et reconnectez-vous — une seule fois suffit pour corriger définitivement ce problème.
                        </p>
                        <div className="mt-3 flex gap-2">
                            <Button size="sm" variant="outline" className="border-[#dadce0]" onClick={load}>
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

    // ── Load error (non-404) — show diagnostic ───────────────────────────────
    if (loadError) {
        return (
            <div className="space-y-4 max-w-2xl">
                <h2 className="text-xl font-medium text-[#202124]">Mon Profil Professionnel</h2>
                <div className="bg-[#fce8e6] rounded-xl border border-[#f5c6c6] px-5 py-4 flex items-start gap-3">
                    <AlertTriangle className="h-5 w-5 text-[#ea4335] flex-shrink-0 mt-0.5" />
                    <div>
                        <p className="text-sm font-medium text-[#c5221f]">Impossible de charger votre profil</p>
                        <p className="text-xs text-[#c5221f] mt-1">{loadError}</p>
                        <p className="text-xs text-[#5f6368] mt-2">
                            Cela peut être dû à une session expirée. Essayez de vous{" "}
                            <a href="/" className="underline text-[#1a73e8]">déconnecter puis reconnecter</a>.
                        </p>
                    </div>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" size="sm" onClick={load}
                        className="border-[#dadce0] text-[#1a73e8] hover:bg-[#e8f0fe]">
                        <RefreshCw className="h-4 w-4 mr-2" />Réessayer
                    </Button>
                    <Button size="sm" onClick={() => { setLoadError(null); setNotFound(true); }}
                        className="bg-[#f29900] hover:bg-[#e68900] text-white">
                        <Plus className="h-4 w-4 mr-2" />Créer un nouveau profil
                    </Button>
                </div>
            </div>
        )
    }

    // ── No actor: show creation form ─────────────────────────────────────────
    if (notFound) {
        return (
            <div className="space-y-4 max-w-2xl">
                <div>
                    <h2 className="text-xl font-medium text-[#202124]">Mon Profil Professionnel</h2>
                    <p className="text-sm text-[#5f6368] mt-0.5">
                        Créez votre profil Business Actor pour représenter votre identité professionnelle.
                    </p>
                </div>

                {/* Explanation card */}
                <div className="bg-[#e8f0fe] rounded-xl border border-[#c5d8fc] px-4 py-3 flex items-start gap-3">
                    <Info className="h-5 w-5 text-[#1a73e8] flex-shrink-0 mt-0.5" />
                    <div className="text-sm text-[#1557b0]">
                        <p className="font-medium mb-1">Qu'est-ce qu'un Business Actor ?</p>
                        <p className="text-xs leading-relaxed">
                            C'est votre <strong>identité professionnelle légale</strong> dans le système :
                            votre nom commercial, NIU, registre de commerce, adresse d'activité.
                            Cette fiche est requise avant de créer ou rejoindre une organisation.
                            Le <strong>Business Owner</strong> est l'utilisateur propriétaire d'une organisation —
                            vous le deviendrez automatiquement en créant votre première organisation.
                        </p>
                    </div>
                </div>

                <Card className="border-[#dadce0]">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-[#5f6368] uppercase tracking-wider flex items-center gap-2">
                            <Plus className="h-4 w-4" /> Créer votre profil professionnel
                        </CardTitle>
                    </CardHeader>
                    <Form {...createForm}>
                        <form onSubmit={createForm.handleSubmit(handleCreate)}>
                            <CardContent className="space-y-4">
                                <FormField control={createForm.control} name="name" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Nom professionnel / Raison sociale <span className="text-[#ea4335]">*</span></FormLabel>
                                        <FormControl>
                                            <Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]"
                                                placeholder="Ex: Andegue François-Lionnel ou Andegue Consulting" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <FormField control={createForm.control} name="businessProfile" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">Description de l'activité</FormLabel>
                                        <FormControl>
                                            <Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]"
                                                placeholder="Ex: Conseil en transformation digitale pour PME africaines" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )} />
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={createForm.control} name="contactPhone" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[#202124]">Téléphone professionnel</FormLabel>
                                            <FormControl>
                                                <Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]"
                                                    placeholder="+237 6XX XX XX XX" {...field} />
                                            </FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={createForm.control} name="niu" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel className="text-[#202124]">NIU (optionnel)</FormLabel>
                                            <FormControl>
                                                <Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]"
                                                    placeholder="M012345678901C" {...field} />
                                            </FormControl>
                                        </FormItem>
                                    )} />
                                </div>
                            </CardContent>
                            <CardFooter className="border-t border-[#f1f3f4] pt-4 justify-end">
                                <Button type="submit" disabled={creating}
                                    className="bg-[#f29900] hover:bg-[#e68900] text-white">
                                    {creating
                                        ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Création…</>
                                        : <><UserCircle className="h-4 w-4 mr-2" />Créer mon profil</>
                                    }
                                </Button>
                            </CardFooter>
                        </form>
                    </Form>
                </Card>
            </div>
        )
    }

    // ── Actor exists: show edit form ─────────────────────────────────────────
    return (
        <div className="space-y-4 max-w-3xl">
            <div className="flex items-start justify-between">
                <div>
                    <h2 className="text-xl font-medium text-[#202124]">Mon Profil Professionnel</h2>
                    <p className="text-sm text-[#5f6368] mt-0.5">
                        Votre identité en tant que porteur d'activité (Business Actor).
                    </p>
                </div>
                <Button variant="ghost" size="sm" onClick={load} disabled={loading}
                    className="text-[#1a73e8] hover:bg-[#e8f0fe]">
                    <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                </Button>
            </div>

            {/* Photo */}
            <Card className="border-[#dadce0]">
                <CardHeader className="pb-3">
                    <CardTitle className="text-sm font-medium text-[#5f6368] uppercase tracking-wider flex items-center gap-2">
                        <UserCircle className="h-4 w-4" /> Photo de profil
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center gap-6">
                        <div className="relative flex-shrink-0">
                            {previewPhoto ? (
                                <img src={previewPhoto} alt={displayName}
                                    className="w-24 h-24 rounded-full object-cover ring-2 ring-[#fef7e0]" />
                            ) : (
                                <div className="w-24 h-24 rounded-full bg-[#f29900] flex items-center justify-center ring-2 ring-[#fef7e0]">
                                    <span className="text-white text-3xl font-medium">{initials}</span>
                                </div>
                            )}
                            {uploadingPhoto && (
                                <div className="absolute inset-0 rounded-full bg-black/40 flex items-center justify-center">
                                    <Loader2 className="h-6 w-6 animate-spin text-white" />
                                </div>
                            )}
                        </div>
                        <div className="space-y-2">
                            <p className="text-sm text-[#202124] font-medium">{displayName}</p>
                            <p className="text-xs text-[#5f6368]">JPG, PNG ou GIF · Max 5 Mo</p>
                            <Button type="button" variant="outline" size="sm"
                                className="border-[#dadce0] text-[#f29900] hover:bg-[#fef7e0]"
                                onClick={() => photoInputRef.current?.click()}
                                disabled={uploadingPhoto}>
                                <Camera className="h-4 w-4 mr-2" />Changer la photo
                            </Button>
                            <input ref={photoInputRef} type="file" accept="image/*" className="hidden"
                                onChange={handlePhotoChange} />
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* ID système */}
            {actor?.id && (
                <Card className="border-[#dadce0]">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xs font-medium text-[#5f6368] uppercase tracking-wider">
                            Identifiant système
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="divide-y divide-[#f1f3f4]">
                        <ReadOnlyField label="ID Business Actor" value={actor.id} />
                        <ReadOnlyField label="Business ID" value={actor.businessId} />
                        <ReadOnlyField label="Créé le" value={actor.createdAt ? new Date(actor.createdAt).toLocaleDateString('fr-FR') : undefined} />
                    </CardContent>
                </Card>
            )}

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <Card className="border-[#dadce0]">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-[#5f6368] uppercase tracking-wider flex items-center gap-2">
                                <UserCircle className="h-4 w-4" /> Identité
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#202124]">Nom / Raison sociale <span className="text-[#ea4335]">*</span></FormLabel>
                                    <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="Ex: Andegue Consulting" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="businessProfile" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#202124]">Description de l'activité</FormLabel>
                                    <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="Ex: Conseil en transformation digitale" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="contactPhone" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#202124]">Téléphone professionnel</FormLabel>
                                    <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="+237 6XX XX XX XX" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="website" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#202124]">Site web</FormLabel>
                                    <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="https://www.monentreprise.cm" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </CardContent>
                    </Card>

                    <Card className="border-[#dadce0]">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-[#5f6368] uppercase tracking-wider flex items-center gap-2">
                                <FileText className="h-4 w-4" /> Informations légales
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <FormField control={form.control} name="niu" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">NIU (DGI)</FormLabel>
                                        <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="M012345678901C" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="tradeRegistryNumber" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel className="text-[#202124]">N° Registre du Commerce</FormLabel>
                                        <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="RC/DLA/2020/B/1234" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-[#dadce0]">
                        <CardHeader className="pb-3">
                            <CardTitle className="text-sm font-medium text-[#5f6368] uppercase tracking-wider flex items-center gap-2">
                                <MapPin className="h-4 w-4" /> Adresses
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <FormField control={form.control} name="businessAddress" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#202124]">Adresse professionnelle</FormLabel>
                                    <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="Bonanjo, Douala, Cameroun" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="privateAddress" render={({ field }) => (
                                <FormItem>
                                    <FormLabel className="text-[#202124]">Adresse personnelle</FormLabel>
                                    <FormControl><Input className="border-[#dadce0] focus-visible:ring-[#1a73e8]" placeholder="Bastos, Yaoundé" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </CardContent>
                        <CardFooter className="border-t border-[#f1f3f4] pt-4 justify-end">
                            <Button type="submit" disabled={saving} className="bg-[#f29900] hover:bg-[#e68900] text-white">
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
