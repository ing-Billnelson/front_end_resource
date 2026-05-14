"use client"

import { useEffect, useState, useCallback } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { AgenciesService } from "@/lib/services/AgenciesService"
import type { CreateAgencyRequest } from "@/lib/models/CreateAgencyRequest"
import type { UpdateAgencyRequest } from "@/lib/models/UpdateAgencyRequest"
import type { Agency } from "@/lib/models/Agency"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog"
import { Landmark, Plus, RefreshCw, Pencil, Trash2, ToggleLeft, ToggleRight, MapPin, Phone, Mail, Star } from "lucide-react"

const agencySchema = z.object({
    name:          z.string().min(2, "Nom requis"),
    type:          z.enum(['HQ', 'WAREHOUSE', 'POS', 'OFFICE']).optional(),
    isHeadquarter: z.boolean().optional(),
    address:       z.string().optional().or(z.literal("")),
    city:          z.string().optional().or(z.literal("")),
    country:       z.string().optional().or(z.literal("")),
    phone:         z.string().optional().or(z.literal("")),
    email:         z.string().email("Email invalide").optional().or(z.literal("")),
    description:   z.string().optional().or(z.literal("")),
    timezone:      z.string().optional().or(z.literal("")),
})
type AgencyForm = z.infer<typeof agencySchema>

const TYPE_CONFIG: Record<string, { label: string; color: string }> = {
    HQ:        { label: "Siège Social",  color: "bg-purple-100 text-purple-700 border-purple-200" },
    WAREHOUSE: { label: "Entrepôt",      color: "bg-orange-100 text-orange-700 border-orange-200" },
    POS:       { label: "Point de vente",color: "bg-green-100 text-green-700 border-green-200" },
    OFFICE:    { label: "Bureau",        color: "bg-blue-100 text-blue-700 border-blue-200" },
}

export default function AgenciesPage() {
    const [agencies, setAgencies] = useState<Agency[]>([])
    const [loading, setLoading] = useState(true)
    const [selected, setSelected] = useState<Agency | null>(null)
    const [isCreateOpen, setIsCreateOpen] = useState(false)
    const [flash, setFlash] = useState<{ msg: string; type: 'ok' | 'err' } | null>(null)

    const showFlash = (msg: string, type: 'ok' | 'err') => {
        setFlash({ msg, type })
        setTimeout(() => setFlash(null), 3500)
    }

    const toArray = <T,>(v: unknown): T[] =>
        Array.isArray(v) ? (v as T[]) : Array.isArray((v as any)?.content) ? (v as any).content : []

    const load = useCallback(async () => {
        setLoading(true)
        try {
            const data = await AgenciesService.getAll()
            setAgencies(toArray<Agency>(data))
            if (selected) {
                const fresh = data.find(a => a.id === selected.id)
                setSelected(fresh ?? null)
            }
        } catch {
            showFlash("Impossible de charger les agences", 'err')
        } finally {
            setLoading(false)
        }
    }, [selected?.id]) // eslint-disable-line react-hooks/exhaustive-deps

    useEffect(() => { load() }, []) // eslint-disable-line react-hooks/exhaustive-deps

    const handleToggle = async (agency: Agency) => {
        try {
            if (agency.isActive) {
                await AgenciesService.deactivate1(agency.id!)
            } else {
                await AgenciesService.activate1(agency.id!)
            }
            await load()
            showFlash(`Agence ${agency.isActive ? 'désactivée' : 'activée'}`, 'ok')
        } catch (e: any) {
            showFlash(e?.message ?? "Erreur", 'err')
        }
    }

    const handleDelete = async (id: string) => {
        try {
            await AgenciesService.delete(id)
            setSelected(null)
            await load()
            showFlash("Agence supprimée", 'ok')
        } catch (e: any) {
            showFlash(e?.message ?? "Impossible de supprimer (siège ou stock existant)", 'err')
        }
    }

    return (
        <div className="space-y-4">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-xl font-bold tracking-tight">Agences & Sites</h1>
                    <p className="text-muted-foreground text-sm">
                        Gérez vos sites, entrepôts et points de vente.
                    </p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" size="sm" onClick={load} disabled={loading}>
                        <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                    </Button>
                    <Button size="sm" onClick={() => setIsCreateOpen(true)}>
                        <Plus className="mr-2 h-4 w-4" /> Nouvelle agence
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

            <div className="flex gap-4">
                {/* List */}
                <Card className="w-2/5 flex flex-col">
                    <CardHeader className="pb-3">
                        <CardTitle className="text-sm font-medium text-muted-foreground">
                            {agencies.length} agence{agencies.length !== 1 ? 's' : ''}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1 overflow-y-auto p-2 space-y-1">
                        {loading ? (
                            <p className="text-sm text-center text-muted-foreground py-8">Chargement…</p>
                        ) : agencies.length === 0 ? (
                            <div className="text-center py-10">
                                <Landmark className="h-8 w-8 text-muted-foreground mx-auto mb-2" />
                                <p className="text-sm text-muted-foreground">Aucune agence définie</p>
                                <Button variant="outline" size="sm" className="mt-3" onClick={() => setIsCreateOpen(true)}>
                                    <Plus className="mr-2 h-3.5 w-3.5" /> Créer la première agence
                                </Button>
                            </div>
                        ) : (
                            agencies.map(a => {
                                const typeConf = TYPE_CONFIG[a.type ?? '']
                                return (
                                    <div
                                        key={a.id}
                                        onClick={() => setSelected(a)}
                                        className={`p-2.5 rounded-lg cursor-pointer transition-colors ${
                                            selected?.id === a.id
                                                ? 'bg-primary/10 border border-primary/20'
                                                : 'hover:bg-accent border border-transparent'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <div className="flex items-center gap-2 min-w-0">
                                                {a.isHeadquarter && <Star className="h-3.5 w-3.5 text-yellow-500 flex-shrink-0" />}
                                                <p className="font-medium text-sm truncate">{a.name}</p>
                                            </div>
                                            <div className="flex items-center gap-1 flex-shrink-0">
                                                {typeConf && (
                                                    <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${typeConf.color}`}>
                                                        {typeConf.label}
                                                    </span>
                                                )}
                                                {!a.isActive && (
                                                    <Badge variant="secondary" className="text-[10px]">Inactif</Badge>
                                                )}
                                            </div>
                                        </div>
                                        {a.city && (
                                            <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                                                <MapPin className="h-3 w-3" /> {a.city}
                                            </p>
                                        )}
                                    </div>
                                )
                            })
                        )}
                    </CardContent>
                </Card>

                {/* Detail */}
                <div className="flex-1">
                    {selected ? (
                        <AgencyDetail
                            agency={selected}
                            onSave={async (values) => {
                                await AgenciesService.update(selected.id!, values)
                                await load()
                                showFlash("Agence mise à jour", 'ok')
                            }}
                            onToggle={() => handleToggle(selected)}
                            onDelete={() => handleDelete(selected.id!)}
                        />
                    ) : (
                        <Card className="h-full flex items-center justify-center min-h-[300px]">
                            <div className="text-center">
                                <Landmark className="h-10 w-10 text-muted-foreground mx-auto mb-3" />
                                <p className="text-muted-foreground text-sm">
                                    Sélectionnez une agence pour la modifier
                                </p>
                                <Button variant="outline" size="sm" className="mt-4" onClick={() => setIsCreateOpen(true)}>
                                    <Plus className="mr-2 h-4 w-4" /> Nouvelle agence
                                </Button>
                            </div>
                        </Card>
                    )}
                </div>
            </div>

            <CreateAgencyDialog
                isOpen={isCreateOpen}
                onClose={() => setIsCreateOpen(false)}
                onSuccess={async (agency) => {
                    setIsCreateOpen(false)
                    await load()
                    setSelected(agency)
                    showFlash("Agence créée avec succès", 'ok')
                }}
            />
        </div>
    )
}

function AgencyDetail({ agency, onSave, onToggle, onDelete }: {
    agency: Agency
    onSave: (values: UpdateAgencyRequest) => Promise<void>
    onToggle: () => Promise<void>
    onDelete: () => Promise<void>
}) {
    const [saving, setSaving] = useState(false)
    const [toggling, setToggling] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const form = useForm<AgencyForm>({
        resolver: zodResolver(agencySchema),
        defaultValues: {
            name:          agency.name ?? "",
            type:          (agency.type as any) ?? undefined,
            isHeadquarter: agency.isHeadquarter ?? false,
            address:       agency.address ?? "",
            city:          agency.city ?? "",
            country:       agency.country ?? "",
            phone:         agency.phone ?? "",
            email:         agency.email ?? "",
            description:   agency.description ?? "",
            timezone:      agency.timezone ?? "",
        },
    })

    const handleSave = async (values: AgencyForm) => {
        setSaving(true)
        setError(null)
        try {
            const clean = Object.fromEntries(
                Object.entries(values).filter(([, v]) => v !== "" && v !== undefined)
            )
            await onSave(clean as UpdateAgencyRequest)
        } catch (e: any) {
            setError(e?.message ?? "Erreur")
        } finally {
            setSaving(false)
        }
    }

    const handleToggle = async () => {
        setToggling(true)
        try { await onToggle() } finally { setToggling(false) }
    }

    const typeConf = TYPE_CONFIG[agency.type ?? '']

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSave)} className="space-y-4">
                {/* Header card */}
                <Card>
                    <CardContent className="pt-4 pb-3">
                        <div className="flex items-start justify-between">
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    {agency.isHeadquarter && <Star className="h-4 w-4 text-yellow-500" />}
                                    <h2 className="text-lg font-bold">{agency.name}</h2>
                                </div>
                                <div className="flex items-center gap-2 flex-wrap">
                                    {typeConf && (
                                        <span className={`text-xs px-2 py-0.5 rounded border font-medium ${typeConf.color}`}>
                                            {typeConf.label}
                                        </span>
                                    )}
                                    <Badge variant={agency.isActive ? "default" : "secondary"}>
                                        {agency.isActive ? "Active" : "Inactive"}
                                    </Badge>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                <Button
                                    type="button" variant="outline" size="sm"
                                    onClick={handleToggle} disabled={toggling}
                                >
                                    {agency.isActive
                                        ? <><ToggleRight className="mr-1.5 h-3.5 w-3.5" /> Désactiver</>
                                        : <><ToggleLeft className="mr-1.5 h-3.5 w-3.5" /> Activer</>
                                    }
                                </Button>
                                <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <Button type="button" variant="destructive" size="sm">
                                            <Trash2 className="h-3.5 w-3.5" />
                                        </Button>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                            <AlertDialogTitle>Supprimer "{agency.name}" ?</AlertDialogTitle>
                                            <AlertDialogDescription>
                                                Impossible si c'est le siège social ou s'il y a du stock lié.
                                            </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                            <AlertDialogCancel>Annuler</AlertDialogCancel>
                                            <AlertDialogAction
                                                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                                onClick={onDelete}
                                            >Supprimer</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </div>
                        </div>
                        {error && <p className="mt-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded px-3 py-2">{error}</p>}
                    </CardContent>
                </Card>

                <Card>
                    <CardContent className="pt-4 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nom <span className="text-red-500">*</span></FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="type" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Type</FormLabel>
                                    <Select onValueChange={(v) => field.onChange(v === "__none__" ? undefined : v)} value={field.value ?? "__none__"}>
                                        <FormControl><SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger></FormControl>
                                        <SelectContent>
                                            <SelectItem value="__none__">—</SelectItem>
                                            <SelectItem value="HQ">Siège Social</SelectItem>
                                            <SelectItem value="WAREHOUSE">Entrepôt</SelectItem>
                                            <SelectItem value="POS">Point de vente</SelectItem>
                                            <SelectItem value="OFFICE">Bureau</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormItem>
                            )} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name="phone" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Téléphone</FormLabel>
                                    <FormControl><Input placeholder="+237 6XX XX XX XX" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl><Input type="email" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <FormField control={form.control} name="address" render={({ field }) => (
                                <FormItem className="col-span-2">
                                    <FormLabel>Adresse</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="city" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Ville</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name="country" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Pays</FormLabel>
                                    <FormControl><Input placeholder="Cameroun" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="timezone" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Fuseau horaire</FormLabel>
                                    <FormControl><Input placeholder="Africa/Douala" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </div>
                        <FormField control={form.control} name="description" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Description</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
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
    )
}

function CreateAgencyDialog({ isOpen, onClose, onSuccess }: {
    isOpen: boolean
    onClose: () => void
    onSuccess: (agency: Agency) => void
}) {
    const [submitting, setSubmitting] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const form = useForm<AgencyForm>({
        resolver: zodResolver(agencySchema),
        defaultValues: { name: "", type: undefined, address: "", city: "", country: "Cameroun", phone: "", email: "", description: "" },
    })

    const handleSubmit = async (values: AgencyForm) => {
        setSubmitting(true)
        setError(null)
        try {
            const body: CreateAgencyRequest = {
                name: values.name,
                ...(values.type && { type: values.type as CreateAgencyRequest['type'] }),
                ...(values.isHeadquarter !== undefined && { isHeadquarter: values.isHeadquarter }),
                ...(values.address && { address: values.address }),
                ...(values.city && { city: values.city }),
                ...(values.country && { country: values.country }),
                ...(values.phone && { phone: values.phone }),
                ...(values.email && { email: values.email }),
                ...(values.description && { description: values.description }),
                ...(values.timezone && { timezone: values.timezone }),
            }
            const agency = await AgenciesService.create(body)
            form.reset()
            onSuccess(agency)
        } catch (e: any) {
            setError(e?.message ?? "Erreur lors de la création")
        } finally {
            setSubmitting(false)
        }
    }

    return (
        <Dialog open={isOpen} onOpenChange={open => { if (!open) onClose() }}>
            <DialogContent className="sm:max-w-[480px]">
                <DialogHeader>
                    <DialogTitle>Nouvelle agence / site</DialogTitle>
                </DialogHeader>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
                        <div className="grid grid-cols-2 gap-3">
                            <FormField control={form.control} name="name" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Nom <span className="text-red-500">*</span></FormLabel>
                                    <FormControl><Input placeholder="Ex: Agence Douala Centre" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="type" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Type</FormLabel>
                                    <Select onValueChange={(v) => field.onChange(v === "__none__" ? undefined : v)} value={field.value ?? "__none__"}>
                                        <FormControl><SelectTrigger><SelectValue placeholder="Type" /></SelectTrigger></FormControl>
                                        <SelectContent>
                                            <SelectItem value="__none__">—</SelectItem>
                                            <SelectItem value="HQ">Siège Social</SelectItem>
                                            <SelectItem value="WAREHOUSE">Entrepôt</SelectItem>
                                            <SelectItem value="POS">Point de vente</SelectItem>
                                            <SelectItem value="OFFICE">Bureau</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </FormItem>
                            )} />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <FormField control={form.control} name="city" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Ville</FormLabel>
                                    <FormControl><Input placeholder="Douala" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="country" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Pays</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            <FormField control={form.control} name="phone" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Téléphone</FormLabel>
                                    <FormControl><Input {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email</FormLabel>
                                    <FormControl><Input type="email" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                        <FormField control={form.control} name="address" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Adresse</FormLabel>
                                <FormControl><Input {...field} /></FormControl>
                            </FormItem>
                        )} />
                        {error && <p className="text-sm text-red-600">{error}</p>}
                        <DialogFooter className="pt-2">
                            <Button type="button" variant="outline" onClick={onClose}>Annuler</Button>
                            <Button type="submit" disabled={submitting}>
                                {submitting ? "Création…" : "Créer l'agence"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    )
}

// Re-export Save icon used in AgencyDetail
import { Save } from "lucide-react"
