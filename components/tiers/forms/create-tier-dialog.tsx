"use client"

import { useState, useEffect } from "react"
import type { OrganizationMember } from "@/lib/models/OrganizationMember"
import { Button } from "@/components/ui/button"
import { Plus, UserCheck, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { TiersDraggableDialog } from "@/components/tiers/ui/draggable-dialog"
import { TierType, Tier, CategorieTransaction } from "@/types/tiers"
import { useTiersStore } from "@/lib/tiers/store"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { EmployeesRolesService } from "@/lib/services/EmployeesRolesService"
import { LogoUpload } from "@/components/ui/logo-upload"
import { RequiredFormLabel } from "@/components/ui/required-mark"
import { usePersistedForm } from "@/hooks/usePersistedForm"
import { ServiceUpsellDialog, useServiceUpsell, SubscriptionGuardAbortError } from "@/components/ui/service-upsell-dialog"

interface CreateTierDialogProps {
    type: TierType
    label?: string
}

// ── Constantes labels ────────────────────────────────────────────────────────

const CATEGORIES_VENTE: { value: CategorieTransaction; label: string }[] = [
    { value: 'DETAIL', label: 'Détail' },
    { value: 'DEMI_GROS', label: 'Demi-gros' },
    { value: 'GROS', label: 'Gros' },
    { value: 'SUPER_GROS', label: 'Super-gros' },
]

const typeLabels: Record<TierType, string> = {
    client: 'Client',
    fournisseur: 'Fournisseur',
    commercial: 'Commercial',
    prospect: 'Prospect',
}

// ── Schéma Zod — valeurs alignées avec les enums backend ─────────────────────

const baseSchema = z.object({
    // Identité
    logoUrl: z.string().optional(),
    referenceCode: z.string().optional(),
    name: z.string().min(2, "Le nom est requis (min 2 caractères)"),
    shortName: z.string().optional(),
    isInternal: z.boolean().optional(),
    linkedMemberId: z.string().optional(),
    typeEntreprise: z.enum(['INDIVIDUAL', 'COMPANY', 'RESELLER']).optional(),
    formeJuridique: z.enum(['SA', 'SARL', 'SAS', 'GIE', 'EI', 'Autre']).optional(),
    businessSector: z.enum(['IT', 'FINANCE', 'HEALTH', 'INDUSTRY', 'COMMERCE']).optional(),
    companySize: z.enum(['MICRO', 'SME', 'ETI', 'LARGE']).optional(),
    description: z.string().optional(),
    // Contact
    email: z.string().email("Email invalide").optional().or(z.literal("")),
    phoneNumber: z.string().optional(),
    fax: z.string().optional(),
    website: z.string().optional(),
    // Adresse (noms backend directs)
    address: z.string().optional(),
    addressComplement: z.string().optional(),
    postalCode: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
    preferredChannel: z.enum(['EMAIL', 'PHONE', 'MAIL', 'IN_PERSON']).optional(),
    // Documents
    tradeRegistryNumber: z.string().optional(),
    taxNumber: z.string().optional(),
    nui: z.string().optional(),
    vatNumber: z.string().optional(),
    siret: z.string().optional(),
    notes: z.string().optional(),
    // Client-specific
    segment: z.enum(['INDIVIDUAL', 'COMPANY', 'RESELLER']).optional(),
    ohadaType: z.enum(['ORDINARY', 'STATE', 'GROUP', 'DOUBTFUL', 'MISC']).optional(),
    acquisitionChannel: z.enum(['WEB', 'NETWORK', 'RECOMMENDATION', 'PROSPECT_CONVERSION']).optional(),
    creditLimit: z.number().optional(),
    vatSubject: z.boolean().optional(),
    categoriesVente: z.array(z.string()).optional(),
    // Fournisseur-specific
    paymentMode: z.enum(['TRANSFER', 'CHECK', 'CASH', 'MOBILE_MONEY']).optional(),
    mainProductType: z.string().optional(),
    deliveryLeadTime: z.string().optional(),
    certification: z.string().optional(),
    conditionsPaiement: z.string().optional(),
    // Commercial-specific
    agentType: z.enum(['INTERNAL', 'EXTERNAL', 'INDEPENDENT']).optional(),
    commission: z.number().optional(),
    matricule: z.string().optional(),
    coveredZones: z.string().optional(),
    specializations: z.string().optional(),
    contractStartDate: z.string().optional(),
    contractEndDate: z.string().optional(),
    // Prospect-specific
    source: z.enum(['WEBSITE', 'SOCIAL_NETWORK', 'EVENT', 'RECOMMENDATION']).optional(),
    potential: z.enum(['LOW', 'MEDIUM', 'HIGH', 'STRATEGIC']).optional(),
    probability: z.number().min(0).max(100).optional(),
    conversionDate: z.string().optional(),
    contact: z.string().optional(),
    familleProspect: z.string().optional(),
}).superRefine((data, ctx) => {
    if (data.isInternal && !data.linkedMemberId?.trim()) {
        ctx.addIssue({
            code: z.ZodIssueCode.custom,
            message: "Sélectionnez un employé pour un client interne",
            path: ["linkedMemberId"],
        })
    }
})

type FormValues = z.infer<typeof baseSchema>

function SectionTitle({ children }: { children: React.ReactNode }) {
    return <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{children}</h3>
}

// ── Composant principal ───────────────────────────────────────────────────────

export function CreateTierDialog({ type, label }: CreateTierDialogProps) {
    const [open, setOpen] = useState(false)
    const [isPrefilling, setIsPrefilling] = useState(false)
    const [employeeSearch, setEmployeeSearch] = useState('')
    const [employees, setEmployees] = useState<OrganizationMember[]>([])
    const [selectedEmployee, setSelectedEmployee] = useState<OrganizationMember | null>(null)
    const [logoUrl, setLogoUrl] = useState<string | undefined>(undefined)
    const { addTier, fetchTiers } = useTiersStore()
    const { withSubscriptionGuard, upsellProps } = useServiceUpsell()

    const form = useForm<FormValues>({
        resolver: zodResolver(baseSchema),
        defaultValues: {
            name: "", shortName: "", isInternal: false, linkedMemberId: "",
            email: "", phoneNumber: "", fax: "", website: "",
            address: "", addressComplement: "", postalCode: "", city: "", country: "Cameroun",
            tradeRegistryNumber: "", taxNumber: "", nui: "", vatNumber: "", siret: "",
            description: "", notes: "",
            mainProductType: "", deliveryLeadTime: "", conditionsPaiement: "", certification: "",
            matricule: "", coveredZones: "", specializations: "",
            contractStartDate: "", contractEndDate: "", conversionDate: "",
            vatSubject: false,
            categoriesVente: [],
            contact: "", familleProspect: "",
        },
    })

    // Persiste le formulaire en cours de saisie (restauré si on ferme/rouvre le dialog)
    const { clearPersisted } = usePersistedForm(`create-tier:${type}`, form)

    const watchedCategories = form.watch("categoriesVente") || []
    const isInternal = form.watch("isInternal")

    useEffect(() => {
        if (isInternal && employees.length === 0) {
            EmployeesRolesService.getEmployees()
                .then(res => {
                    const list: OrganizationMember[] = Array.isArray(res) ? res : (res as any)?.content ?? []
                    setEmployees(list.filter(e => e.active !== false))
                })
                .catch(() => {})
        }
    }, [isInternal]) // eslint-disable-line react-hooks/exhaustive-deps

    const filteredEmployees = employees.filter(e => {
        const q = employeeSearch.toLowerCase()
        if (!q) return true
        const name = `${e.userFirstName ?? ''} ${e.userLastName ?? ''}`.toLowerCase()
        return name.includes(q) || (e.userEmail ?? '').toLowerCase().includes(q) || (e.matricule ?? '').toLowerCase().includes(q)
    })

    const toggleCategory = (value: string) => {
        const current = form.getValues("categoriesVente") as string[] || []
        form.setValue("categoriesVente", current.includes(value) ? current.filter(v => v !== value) : [...current, value])
    }

    const handlePrefillFromEmployee = async () => {
        if (!selectedEmployee?.id) return
        setIsPrefilling(true)
        try {
            const prefill = await EmployeesRolesService.getCustomerPrefill(selectedEmployee.id)
            form.setValue('name', prefill.name)
            if (prefill.shortName) form.setValue('shortName', prefill.shortName)
            if (prefill.email) form.setValue('email', prefill.email)
            if (prefill.phoneNumber) form.setValue('phoneNumber', prefill.phoneNumber)
            form.setValue('isInternal', true)
            form.setValue('linkedMemberId', prefill.linkedMemberId)
            toast.success(`Données pré-remplies depuis ${selectedEmployee.userFirstName} ${selectedEmployee.userLastName}`)
        } catch (e: any) {
            toast.error(e?.message ?? 'Impossible de récupérer les données de cet employé.')
        } finally {
            setIsPrefilling(false)
        }
    }

    const onSubmit = async (values: FormValues) => {
        try {
            const newTier = {
                ...values,
                logoUrl: logoUrl || values.logoUrl,
                type,
                active: true,
                // isInternal and linkedMemberId forwarded to backend (id/createdAt auto-generated by backend)
                ...(type === 'client' && { segment: values.segment || 'COMPANY' as const }),
                ...(type === 'commercial' && {
                    agentType: values.agentType || 'INTERNAL' as const,
                    commission: values.commission ?? 0,
                    matricule: values.matricule,
                    coveredZones: values.coveredZones,
                    specializations: values.specializations,
                    contractStartDate: values.contractStartDate || undefined,
                    contractEndDate: values.contractEndDate || undefined,
                }),
                ...(type === 'prospect' && { potential: values.potential || 'MEDIUM' as const }),
            } as Tier
            await withSubscriptionGuard(() => addTier(newTier))
            fetchTiers()
            clearPersisted()
            form.reset()
            setEmployeeSearch('')
            setSelectedEmployee(null)
            setLogoUrl(undefined)
            setOpen(false)
            const email = (values.email || '').trim()
            toast.success(
                email
                    ? `${typeLabels[type]} créé. Les identifiants portail seront envoyés à ${email} si SMTP est configuré sur le serveur.`
                    : `${typeLabels[type]} créé avec succès.`,
            )
        } catch (error: any) {
            // SubscriptionGuardAbortError means the upsell dialog is now open —
            // do not close the form or show an error toast; the dialog handles it.
            if (error instanceof SubscriptionGuardAbortError) return;
            toast.error(error?.message || "Erreur lors de la création")
        }
    }

    return (
        <>
            <Button onClick={() => setOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="mr-2 h-4 w-4" />
                {label || `Nouveau ${typeLabels[type]}`}
            </Button>

            {/* Dialog d'activation de service (upsell abonnement) */}
            <ServiceUpsellDialog
                {...upsellProps}
                onSubscribed={() => { upsellProps.onSubscribed?.(); fetchTiers(); }}
            />

            <TiersDraggableDialog
                isOpen={open}
                onClose={() => setOpen(false)}
                title={`Nouveau ${typeLabels[type]}`}
                width="w-[700px]"
            >
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <Tabs defaultValue="identite" className="w-full">
                            <TabsList className="grid w-full grid-cols-4">
                                <TabsTrigger value="identite">Identité</TabsTrigger>
                                <TabsTrigger value="contact">Contact</TabsTrigger>
                                <TabsTrigger value="specifique">
                                    {type === 'client' ? 'Client' : type === 'fournisseur' ? 'Fournisseur' : type === 'commercial' ? 'Commercial' : 'Prospect'}
                                </TabsTrigger>
                                <TabsTrigger value="documents">Documents</TabsTrigger>
                            </TabsList>

                            {/* ── TAB 1 – IDENTITÉ ─────────────────────────── */}
                            <TabsContent value="identite" className="space-y-4 pt-4">
                                {/* Logo Upload */}
                                <div className="flex justify-center pb-2">
                                    <LogoUpload
                                        currentUrl={logoUrl}
                                        onUpload={(url) => {
                                            setLogoUrl(url)
                                            form.setValue('logoUrl', url)
                                        }}
                                        onRemove={() => {
                                            setLogoUrl(undefined)
                                            form.setValue('logoUrl', '')
                                        }}
                                        size="md"
                                        label="Logo / Photo"
                                    />
                                </div>
                                <SectionTitle>Identification</SectionTitle>
                                <FormField control={form.control} name="name" render={({ field }) => (
                                    <FormItem>
                                        <RequiredFormLabel>Nom / Raison Sociale</RequiredFormLabel>
                                        <FormControl><Input placeholder="Ex: Brasseries du Cameroun SA" {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="shortName" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Abréviation</FormLabel>
                                            <FormControl><Input placeholder="Ex: BC" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="referenceCode" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Code référence</FormLabel>
                                            <FormControl>
                                                <Input placeholder="Ex: CLI-2026-001 (auto si vide)" className="font-mono" {...field} />
                                            </FormControl>
                                            <p className="text-[11px] text-gray-500">Généré automatiquement si laissé vide.</p>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                </div>

                                {/* Internal tiers toggle (clients only) */}
                                {type === 'client' && (
                                    <div className="space-y-3">
                                        <FormField control={form.control} name="isInternal" render={({ field }) => (
                                            <FormItem className="flex items-center gap-3 rounded-md border border-indigo-200 p-3 bg-indigo-50">
                                                <FormControl>
                                                    <Switch checked={field.value ?? false} onCheckedChange={field.onChange} />
                                                </FormControl>
                                                <div>
                                                    <FormLabel className="!mt-0 font-medium">
                                                        Client interne (employé)
                                                        {isInternal && <span className="text-red-500 ml-0.5">*</span>}
                                                    </FormLabel>
                                                    <p className="text-xs text-gray-500">Lier ce client à un compte employé existant</p>
                                                </div>
                                            </FormItem>
                                        )} />
                                        {isInternal && (
                                            <div className="rounded-md border border-indigo-200 bg-indigo-50 p-3 space-y-2">
                                                <p className="text-xs font-medium text-indigo-700">Pré-remplir depuis un employé</p>
                                                <Input
                                                    className="h-8 text-xs"
                                                    placeholder="Rechercher par nom, email ou matricule…"
                                                    value={employeeSearch}
                                                    onChange={e => { setEmployeeSearch(e.target.value); setSelectedEmployee(null) }}
                                                />
                                                {employeeSearch && filteredEmployees.length > 0 && !selectedEmployee && (
                                                    <div className="max-h-36 overflow-y-auto rounded border border-indigo-200 bg-white divide-y divide-gray-100 text-xs shadow-sm">
                                                        {filteredEmployees.map(emp => (
                                                            <button
                                                                key={emp.id}
                                                                type="button"
                                                                className="w-full text-left px-3 py-2 hover:bg-indigo-50 transition-colors"
                                                                onClick={() => { setSelectedEmployee(emp); setEmployeeSearch(`${emp.userFirstName} ${emp.userLastName}${emp.matricule ? ` — ${emp.matricule}` : ''}`) }}
                                                            >
                                                                <span className="font-medium">{emp.userFirstName} {emp.userLastName}</span>
                                                                <span className="text-gray-400 ml-2">{emp.userEmail}</span>
                                                                {emp.matricule && <span className="font-mono text-indigo-600 ml-2">{emp.matricule}</span>}
                                                            </button>
                                                        ))}
                                                    </div>
                                                )}
                                                {employeeSearch && filteredEmployees.length === 0 && (
                                                    <p className="text-[10px] text-indigo-400">Aucun employé trouvé</p>
                                                )}
                                                <Button
                                                    type="button"
                                                    size="sm"
                                                    variant="outline"
                                                    className="h-8 text-xs border-indigo-400 text-indigo-700 w-full"
                                                    disabled={isPrefilling || !selectedEmployee}
                                                    onClick={handlePrefillFromEmployee}
                                                >
                                                    {isPrefilling
                                                        ? <Loader2 className="h-3.5 w-3.5 animate-spin" />
                                                        : <><UserCheck className="h-3.5 w-3.5 mr-1" />Pré-remplir depuis cet employé</>}
                                                </Button>
                                                <p className="text-[10px] text-indigo-500">
                                                    Sélectionnez un employé dans la liste pour charger ses informations automatiquement.
                                                </p>
                                                <FormField control={form.control} name="linkedMemberId" render={() => (
                                                    <FormItem className="hidden">
                                                        <FormMessage />
                                                    </FormItem>
                                                )} />
                                            </div>
                                        )}
                                    </div>
                                )}
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="typeEntreprise" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Type</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Type d'entité" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="INDIVIDUAL">Particulier</SelectItem>
                                                    <SelectItem value="COMPANY">Entreprise</SelectItem>
                                                    <SelectItem value="RESELLER">Revendeur</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="formeJuridique" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Forme Juridique</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {['SA', 'SARL', 'SAS', 'GIE', 'EI', 'Autre'].map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="businessSector" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Secteur d'Activité</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="COMMERCE">Commerce / Distribution</SelectItem>
                                                    <SelectItem value="INDUSTRY">Industrie / Production</SelectItem>
                                                    <SelectItem value="IT">IT / Technologie</SelectItem>
                                                    <SelectItem value="FINANCE">Finance / Assurance</SelectItem>
                                                    <SelectItem value="HEALTH">Santé / Pharmacie</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="companySize" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Taille</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Taille" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="MICRO">Micro (&lt; 10 salariés)</SelectItem>
                                                    <SelectItem value="SME">PME (10–249)</SelectItem>
                                                    <SelectItem value="ETI">ETI (250–4999)</SelectItem>
                                                    <SelectItem value="LARGE">Grande (5000+)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="description" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Description</FormLabel>
                                        <FormControl><Textarea placeholder="Brève description de l'activité..." rows={2} {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </TabsContent>

                            {/* ── TAB 2 – CONTACT ──────────────────────────── */}
                            <TabsContent value="contact" className="space-y-4 pt-4">
                                <SectionTitle>Coordonnées</SectionTitle>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="email" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email</FormLabel>
                                            <FormControl><Input type="email" placeholder="contact@entreprise.cm" {...field} /></FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="phoneNumber" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Téléphone</FormLabel>
                                            <FormControl><Input placeholder="+237 6XX XXX XXX" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="fax" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Fax</FormLabel>
                                            <FormControl><Input placeholder="+237 2XX XXX XXX" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="website" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Site Web</FormLabel>
                                            <FormControl><Input placeholder="https://www.entreprise.cm" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="preferredChannel" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Canal de communication préféré</FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value || ""}>
                                            <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                            <SelectContent>
                                                <SelectItem value="EMAIL">Email</SelectItem>
                                                <SelectItem value="PHONE">Téléphone</SelectItem>
                                                <SelectItem value="MAIL">Courrier postal</SelectItem>
                                                <SelectItem value="IN_PERSON">En personne</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </FormItem>
                                )} />
                                <SectionTitle>Adresse</SectionTitle>
                                <FormField control={form.control} name="address" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Adresse</FormLabel>
                                        <FormControl><Input placeholder="Rue, Quartier, Immeuble..." {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="addressComplement" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Complément</FormLabel>
                                        <FormControl><Input placeholder="Bâtiment B, Porte 4..." {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <div className="grid grid-cols-3 gap-4">
                                    <FormField control={form.control} name="city" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Ville</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Ville" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {['Douala', 'Yaoundé', 'Bafoussam', 'Bamenda', 'Garoua', 'Maroua', 'Ngaoundéré', 'Bertoua', 'Ebolowa', 'Kumba'].map(v => (
                                                        <SelectItem key={v} value={v}>{v}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="postalCode" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>BP / Code Postal</FormLabel>
                                            <FormControl><Input placeholder="BP 1234" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="country" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Pays</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || "Cameroun"}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Pays" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="Cameroun">Cameroun</SelectItem>
                                                    <SelectItem value="Congo">Congo</SelectItem>
                                                    <SelectItem value="Tchad">Tchad</SelectItem>
                                                    <SelectItem value="Gabon">Gabon</SelectItem>
                                                    <SelectItem value="République Centrafricaine">RCA</SelectItem>
                                                    <SelectItem value="Guinée Équatoriale">Guinée Équatoriale</SelectItem>
                                                    <SelectItem value="Côte d'Ivoire">Côte d'Ivoire</SelectItem>
                                                    <SelectItem value="Sénégal">Sénégal</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                </div>
                            </TabsContent>

                            {/* ── TAB 3 – SPÉCIFIQUE PAR TYPE ──────────────── */}
                            <TabsContent value="specifique" className="space-y-4 pt-4">

                                {/* CLIENT */}
                                {type === 'client' && (
                                    <>
                                        <SectionTitle>Profil Commercial Client</SectionTitle>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="segment" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Segment</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Segment client" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="INDIVIDUAL">Particulier</SelectItem>
                                                            <SelectItem value="COMPANY">Entreprise</SelectItem>
                                                            <SelectItem value="RESELLER">Revendeur</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="ohadaType" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Classe OHADA</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Type comptable OHADA" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="ORDINARY">Ordinaire</SelectItem>
                                                            <SelectItem value="STATE">État / Administration</SelectItem>
                                                            <SelectItem value="GROUP">Groupe / Société mère</SelectItem>
                                                            <SelectItem value="DOUBTFUL">Douteux</SelectItem>
                                                            <SelectItem value="MISC">Divers</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="acquisitionChannel" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Canal d'Acquisition</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Comment a-t-il été acquis ?" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="WEB">Site Web / Digital</SelectItem>
                                                            <SelectItem value="NETWORK">Réseau / Terrain</SelectItem>
                                                            <SelectItem value="RECOMMENDATION">Recommandation</SelectItem>
                                                            <SelectItem value="PROSPECT_CONVERSION">Conversion Prospect</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="creditLimit" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Plafond Crédit (XAF)</FormLabel>
                                                    <FormControl>
                                                        <Input type="number" placeholder="5 000 000"
                                                            {...field} value={field.value ?? ''}
                                                            onChange={e => field.onChange(e.target.value === '' ? undefined : Number(e.target.value))} />
                                                    </FormControl>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <SectionTitle>Catégories de Vente Autorisées</SectionTitle>
                                        <div className="grid grid-cols-2 gap-2">
                                            {CATEGORIES_VENTE.map(c => (
                                                <div key={c.value} className="flex items-center gap-2 p-3 rounded-md border border-gray-100 bg-gray-50 hover:bg-blue-50 transition-colors">
                                                    <Checkbox
                                                        id={`cv-${c.value}`}
                                                        checked={watchedCategories.includes(c.value)}
                                                        onCheckedChange={() => toggleCategory(c.value)}
                                                    />
                                                    <label htmlFor={`cv-${c.value}`} className="text-sm text-gray-700 cursor-pointer font-medium">{c.label}</label>
                                                </div>
                                            ))}
                                        </div>
                                        <FormField control={form.control} name="vatSubject" render={({ field }) => (
                                            <FormItem className="flex items-center gap-3 rounded-md border border-gray-200 p-3 bg-amber-50">
                                                <FormControl>
                                                    <Switch checked={field.value ?? false} onCheckedChange={field.onChange} />
                                                </FormControl>
                                                <div>
                                                    <FormLabel className="!mt-0 font-medium">Assujetti à la TVA</FormLabel>
                                                    <p className="text-xs text-gray-500">Activer si ce client paie la TVA sur ses achats</p>
                                                </div>
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="notes" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Notes internes</FormLabel>
                                                <FormControl><Textarea placeholder="Informations complémentaires, conditions particulières..." rows={2} {...field} /></FormControl>
                                            </FormItem>
                                        )} />
                                    </>
                                )}

                                {/* FOURNISSEUR */}
                                {type === 'fournisseur' && (
                                    <>
                                        <SectionTitle>Profil Fournisseur</SectionTitle>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="paymentMode" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Mode de Paiement</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Comment le payer ?" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="TRANSFER">Virement bancaire</SelectItem>
                                                            <SelectItem value="CHECK">Chèque</SelectItem>
                                                            <SelectItem value="CASH">Espèces</SelectItem>
                                                            <SelectItem value="MOBILE_MONEY">Mobile Money (MTN / Orange)</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="deliveryLeadTime" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Délai de Livraison</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Délai habituel" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="24h">24h</SelectItem>
                                                            <SelectItem value="48h">48h</SelectItem>
                                                            <SelectItem value="3-5 jours">3–5 jours</SelectItem>
                                                            <SelectItem value="7-14 jours">7–14 jours</SelectItem>
                                                            <SelectItem value="15-30 jours">15–30 jours</SelectItem>
                                                            <SelectItem value="+30 jours">Plus de 30 jours</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="mainProductType" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Type de Produit Principal</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Que fournit-il ?" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="CONSUMABLE">Consommables</SelectItem>
                                                            <SelectItem value="EQUIPMENT">Équipements</SelectItem>
                                                            <SelectItem value="RAW_MATERIAL">Matières premières</SelectItem>
                                                            <SelectItem value="HARDWARE">Matériel / Hardware</SelectItem>
                                                            <SelectItem value="SOFTWARE">Logiciels</SelectItem>
                                                            <SelectItem value="SERVICE">Prestations de service</SelectItem>
                                                            <SelectItem value="OTHER">Autre</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="conditionsPaiement" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Conditions de Paiement</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Délai de règlement" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="Comptant">Comptant (à la livraison)</SelectItem>
                                                            <SelectItem value="15 jours">15 jours</SelectItem>
                                                            <SelectItem value="30 jours">30 jours</SelectItem>
                                                            <SelectItem value="45 jours">45 jours</SelectItem>
                                                            <SelectItem value="60 jours">60 jours</SelectItem>
                                                            <SelectItem value="30 jours fin de mois">30 jours fin de mois</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <FormField control={form.control} name="certification" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Certification</FormLabel>
                                                <Select onValueChange={field.onChange} value={field.value || ""}>
                                                    <FormControl><SelectTrigger><SelectValue placeholder="Certification qualité (si applicable)" /></SelectTrigger></FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="ISO 9001:2015">ISO 9001:2015</SelectItem>
                                                        <SelectItem value="ISO 14001">ISO 14001</SelectItem>
                                                        <SelectItem value="ISO 45001">ISO 45001</SelectItem>
                                                        <SelectItem value="CE">Marquage CE</SelectItem>
                                                        <SelectItem value="Aucune">Aucune</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="notes" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Notes internes</FormLabel>
                                                <FormControl><Textarea placeholder="Conditions particulières, remarques..." rows={2} {...field} /></FormControl>
                                            </FormItem>
                                        )} />
                                    </>
                                )}

                                {/* COMMERCIAL */}
                                {type === 'commercial' && (
                                    <>
                                        <SectionTitle>Profil Agent Commercial</SectionTitle>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="agentType" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Type d'Agent</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Statut de l'agent" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="INTERNAL">Interne (salarié)</SelectItem>
                                                            <SelectItem value="EXTERNAL">Externe (prestataire)</SelectItem>
                                                            <SelectItem value="INDEPENDENT">Indépendant (VRP)</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="matricule" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Matricule</FormLabel>
                                                    <FormControl><Input placeholder="M-2024-001" {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="commission" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Taux de Commission (%)</FormLabel>
                                                    <FormControl>
                                                        <Input type="number" placeholder="5" min={0} max={100} step={0.5}
                                                            {...field} value={field.value ?? ''}
                                                            onChange={e => field.onChange(e.target.value === '' ? undefined : Number(e.target.value))} />
                                                    </FormControl>
                                                </FormItem>
                                            )} />
                                            <div />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="contractStartDate" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Début de Contrat</FormLabel>
                                                    <FormControl><Input type="date" {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="contractEndDate" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Fin de Contrat</FormLabel>
                                                    <FormControl><Input type="date" {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <FormField control={form.control} name="coveredZones" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Zones Couvertes</FormLabel>
                                                <Select onValueChange={field.onChange} value={field.value || ""}>
                                                    <FormControl><SelectTrigger><SelectValue placeholder="Zone géographique principale" /></SelectTrigger></FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="Littoral">Littoral (Douala)</SelectItem>
                                                        <SelectItem value="Centre">Centre (Yaoundé)</SelectItem>
                                                        <SelectItem value="Ouest">Ouest (Bafoussam)</SelectItem>
                                                        <SelectItem value="Nord-Ouest">Nord-Ouest (Bamenda)</SelectItem>
                                                        <SelectItem value="Adamaoua">Adamaoua (Ngaoundéré)</SelectItem>
                                                        <SelectItem value="Nord">Nord (Garoua)</SelectItem>
                                                        <SelectItem value="Extrême-Nord">Extrême-Nord (Maroua)</SelectItem>
                                                        <SelectItem value="Est">Est (Bertoua)</SelectItem>
                                                        <SelectItem value="Sud">Sud (Ebolowa)</SelectItem>
                                                        <SelectItem value="Sud-Ouest">Sud-Ouest (Buea)</SelectItem>
                                                        <SelectItem value="National">National (tout le Cameroun)</SelectItem>
                                                        <SelectItem value="International">International (CEMAC)</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="specializations" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Spécialisations</FormLabel>
                                                <Select onValueChange={field.onChange} value={field.value || ""}>
                                                    <FormControl><SelectTrigger><SelectValue placeholder="Marché cible" /></SelectTrigger></FormControl>
                                                    <SelectContent>
                                                        <SelectItem value="B2B">B2B (Entreprises)</SelectItem>
                                                        <SelectItem value="B2C">B2C (Particuliers)</SelectItem>
                                                        <SelectItem value="B2G">B2G (Secteur public)</SelectItem>
                                                        <SelectItem value="GRANDS_COMPTES">Grands comptes</SelectItem>
                                                        <SelectItem value="PME">PME / TPE</SelectItem>
                                                        <SelectItem value="EXPORT">Export</SelectItem>
                                                    </SelectContent>
                                                </Select>
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="notes" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Notes</FormLabel>
                                                <FormControl><Textarea placeholder="Objectifs, territoire, conditions particulières..." rows={2} {...field} /></FormControl>
                                            </FormItem>
                                        )} />
                                    </>
                                )}

                                {/* PROSPECT */}
                                {type === 'prospect' && (
                                    <>
                                        <SectionTitle>Qualification du Prospect</SectionTitle>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="source" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Source d'Acquisition</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Comment est-il arrivé ?" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="WEBSITE">Site Web / SEO</SelectItem>
                                                            <SelectItem value="SOCIAL_NETWORK">Réseaux Sociaux</SelectItem>
                                                            <SelectItem value="EVENT">Salon / Événement</SelectItem>
                                                            <SelectItem value="RECOMMENDATION">Recommandation / Bouche-à-oreille</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="potential" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Potentiel</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Niveau d'opportunité" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="LOW">Faible</SelectItem>
                                                            <SelectItem value="MEDIUM">Moyen</SelectItem>
                                                            <SelectItem value="HIGH">Élevé</SelectItem>
                                                            <SelectItem value="STRATEGIC">Stratégique</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="probability" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Probabilité de conversion (%)</FormLabel>
                                                    <Select onValueChange={v => field.onChange(Number(v))} value={field.value?.toString() || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Estimation" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map(v => (
                                                                <SelectItem key={v} value={String(v)}>{v}%</SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="conversionDate" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Date de Conversion Prévue</FormLabel>
                                                    <FormControl><Input type="date" {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="contact" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Nom du contact</FormLabel>
                                                    <FormControl><Input placeholder="Ex: Jean Dupont" {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="familleProspect" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Famille / Catégorie</FormLabel>
                                                    <FormControl><Input placeholder="Ex: Grand Compte" {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <FormField control={form.control} name="notes" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Notes de suivi</FormLabel>
                                                <FormControl><Textarea placeholder="Contexte de la rencontre, besoins identifiés, prochaines étapes..." rows={3} {...field} /></FormControl>
                                            </FormItem>
                                        )} />
                                    </>
                                )}
                            </TabsContent>

                            {/* ── TAB 4 – DOCUMENTS ────────────────────────── */}
                            <TabsContent value="documents" className="space-y-4 pt-4">
                                <SectionTitle>Identification Légale & Fiscale</SectionTitle>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="tradeRegistryNumber" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>N° Registre de Commerce (RC)</FormLabel>
                                            <FormControl><Input placeholder="RC/DLA/2020/B/1234" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="taxNumber" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>N° Contribuable (DGI)</FormLabel>
                                            <FormControl><Input placeholder="M012345678901F" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="nui" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>NUI (Numéro Unique d'Identification)</FormLabel>
                                            <FormControl><Input placeholder="P000000000000A" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="vatNumber" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>N° TVA Intracommunautaire</FormLabel>
                                            <FormControl><Input placeholder="FR76 XXXX..." {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="siret" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>SIRET (si applicable — France / UE)</FormLabel>
                                        <FormControl><Input placeholder="12345678901234" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-xs text-blue-700">
                                    <p className="font-medium mb-1">Le compte comptable OHADA sera généré automatiquement après la création.</p>
                                    <p>Client → 411XXX · Fournisseur → 401XXX · Commercial → 421XXX · Prospect → 469XXX</p>
                                </div>
                            </TabsContent>
                        </Tabs>

                        <div className="flex justify-end gap-3 pt-2 border-t border-gray-100 mt-2">
                            <p className="mr-auto text-[11px] text-gray-400 self-center">
                                <span className="text-red-500">*</span> Champ obligatoire
                            </p>
                            <Button type="button" variant="outline" onClick={() => { form.reset(); setOpen(false); }}>
                                Annuler
                            </Button>
                            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white">
                                Créer le {typeLabels[type]}
                            </Button>
                        </div>
                    </form>
                </Form>
            </TiersDraggableDialog>
        </>
    )
}
