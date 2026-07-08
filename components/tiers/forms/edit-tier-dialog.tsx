"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Edit2 } from "lucide-react"
import { TiersDraggableDialog } from "@/components/tiers/ui/draggable-dialog"
import { Tier, TierType, CategorieTransaction, LABEL_CATEGORIE_TRANSACTION } from "@/types/tiers"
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
import { LogoUpload } from "@/components/ui/logo-upload"
import { getTierLogoUrl } from "@/lib/tiers/display"
import { toast } from "sonner"

interface EditTierDialogProps {
    tier: Tier
    compact?: boolean
}

const CATEGORIES_VENTE: CategorieTransaction[] = ['DETAIL', 'DEMI_GROS', 'GROS', 'SUPER_GROS']

const CAMEROONIAN_CITIES = [
    'Yaoundé', 'Douala', 'Bafoussam', 'Bamenda', 'Garoua', 'Maroua',
    'Ngaoundéré', 'Bertoua', 'Ebolowa', 'Buea', 'Limbé', 'Kumba',
    'Nkongsamba', 'Edéa', 'Kribi',
]

const COUNTRIES = [
    { value: 'Cameroun', label: 'Cameroun' },
    { value: 'Nigéria', label: 'Nigéria' },
    { value: 'Tchad', label: 'Tchad' },
    { value: 'République Centrafricaine', label: 'République Centrafricaine' },
    { value: 'Congo', label: 'Congo' },
    { value: 'Gabon', label: 'Gabon' },
    { value: "Guinée Équatoriale", label: "Guinée Équatoriale" },
    { value: "Côte d'Ivoire", label: "Côte d'Ivoire" },
    { value: 'Sénégal', label: 'Sénégal' },
    { value: 'France', label: 'France' },
]

const editSchema = z.object({
    logoUrl: z.string().optional(),
    name: z.string().min(2, "Le nom est requis"),
    shortName: z.string().optional(),
    code: z.string().optional(),
    typeEntreprise: z.enum(['INDIVIDUAL', 'COMPANY', 'RESELLER']).optional().or(z.literal("")),
    formeJuridique: z.string().optional(),
    businessSector: z.enum(['IT', 'FINANCE', 'HEALTH', 'INDUSTRY', 'COMMERCE']).optional().or(z.literal("")),
    companySize: z.enum(['MICRO', 'SME', 'ETI', 'LARGE']).optional().or(z.literal("")),
    description: z.string().optional(),
    email: z.string().email("Email invalide").optional().or(z.literal("")),
    phoneNumber: z.string().optional(),
    fax: z.string().optional(),
    website: z.string().optional(),
    address: z.string().optional(),
    addressComplement: z.string().optional(),
    postalCode: z.string().optional(),
    city: z.string().optional(),
    country: z.string().optional(),
    preferredChannel: z.enum(['EMAIL', 'PHONE', 'MAIL', 'IN_PERSON']).optional().or(z.literal("")),
    tradeRegistryNumber: z.string().optional(),
    taxNumber: z.string().optional(),
    nui: z.string().optional(),
    siret: z.string().optional(),
    vatNumber: z.string().optional(),
    // Client
    segment: z.enum(['INDIVIDUAL', 'COMPANY', 'RESELLER']).optional().or(z.literal("")),
    ohadaType: z.enum(['ORDINARY', 'STATE', 'GROUP', 'DOUBTFUL', 'MISC']).optional().or(z.literal("")),
    acquisitionChannel: z.enum(['WEB', 'NETWORK', 'RECOMMENDATION', 'PROSPECT_CONVERSION']).optional().or(z.literal("")),
    creditLimit: z.number().optional(),
    vatSubject: z.boolean().optional(),
    categoriesVente: z.array(z.string()).optional(),
    notes: z.string().optional(),
    // Fournisseur
    paymentMode: z.enum(['TRANSFER', 'CHECK', 'CASH', 'MOBILE_MONEY']).optional().or(z.literal("")),
    mainProductType: z.string().optional(),
    deliveryLeadTime: z.string().optional(),
    conditionsPaiement: z.string().optional(),
    certification: z.string().optional(),
    // Commercial
    agentType: z.enum(['INTERNAL', 'EXTERNAL', 'INDEPENDENT']).optional().or(z.literal("")),
    commission: z.number().optional(),
    matricule: z.string().optional(),
    coveredZones: z.string().optional(),
    specializations: z.string().optional(),
    contractStartDate: z.string().optional(),
    contractEndDate: z.string().optional(),
    // Prospect
    source: z.enum(['WEBSITE', 'SOCIAL_NETWORK', 'EVENT', 'RECOMMENDATION']).optional().or(z.literal("")),
    potential: z.enum(['LOW', 'MEDIUM', 'HIGH', 'STRATEGIC']).optional().or(z.literal("")),
    probability: z.number().optional(),
    conversionDate: z.string().optional(),
    contact: z.string().optional(),
    familleProspect: z.string().optional(),
})

type EditFormValues = z.infer<typeof editSchema>

const typeTabLabel: Record<TierType, string> = {
    client: 'Profil Client',
    fournisseur: 'Profil Fourn.',
    commercial: 'Profil Comm.',
    prospect: 'Profil Prospect',
}

function SectionTitle({ children }: { children: React.ReactNode }) {
    return <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">{children}</h3>
}

function tierToEditFormValues(tier: Tier): EditFormValues {
    const clientData = tier.type === "client" ? tier : null
    const fournisseurData = tier.type === "fournisseur" ? tier : null
    const commercialData = tier.type === "commercial" ? tier : null
    const prospectData = tier.type === "prospect" ? tier : null

    return {
        logoUrl: getTierLogoUrl(tier),
        name: tier.name || "",
        shortName: tier.shortName || "",
        code: tier.code || "",
        typeEntreprise: (tier as any).typeEntreprise || "",
        formeJuridique: (tier as any).formeJuridique || (tier as any).legalForm || "",
        businessSector: (tier.businessSector as any) || "",
        companySize: (tier.companySize as any) || "",
        description: tier.description || tier.longName || "",
        email: tier.email || "",
        phoneNumber: tier.phoneNumber || "",
        fax: (tier as any).fax || "",
        website: tier.website || "",
        address: tier.address || "",
        addressComplement: (tier as any).complement || (tier as any).addressComplement || "",
        postalCode: tier.postalCode || "",
        city: tier.city || "",
        country: (tier as any).pays || (tier as any).country || "",
        preferredChannel: (tier.preferredChannel as any) || "",
        tradeRegistryNumber: tier.tradeRegistryNumber || "",
        taxNumber: tier.taxNumber || "",
        nui: tier.nui || (tier as any).uniqueIdentificationNumber || "",
        siret: (tier as any).siret || "",
        vatNumber: (tier as any).vatNumber || "",
        notes: (tier as any).notes || "",
        segment: clientData ? (clientData.segment || "") : "",
        ohadaType: clientData ? ((clientData as any).ohadaType || "") : "",
        acquisitionChannel: clientData ? (clientData.acquisitionChannel || "") : "",
        creditLimit: clientData?.creditLimit,
        vatSubject: clientData?.vatSubject || false,
        categoriesVente: clientData?.categoriesVente || [],
        paymentMode: fournisseurData ? (fournisseurData.paymentMode || "") : "",
        mainProductType: fournisseurData ? (fournisseurData.mainProductType || "") : "",
        deliveryLeadTime: fournisseurData ? (fournisseurData.deliveryLeadTime || "") : "",
        conditionsPaiement: fournisseurData ? ((fournisseurData as any).conditionsPaiement || "") : "",
        certification: fournisseurData ? (fournisseurData.certification || "") : "",
        agentType: commercialData ? (commercialData.agentType || "") : "",
        matricule: commercialData ? (commercialData.matricule || "") : "",
        commission: commercialData?.commissionRate ?? commercialData?.commission,
        coveredZones: commercialData ? (String(commercialData.coveredZones || "")) : "",
        specializations: commercialData ? (String(commercialData.specializations || "")) : "",
        contractStartDate: commercialData?.contractStartDate
            ? new Date(commercialData.contractStartDate as any).toISOString().split("T")[0]
            : "",
        contractEndDate: commercialData?.contractEndDate
            ? new Date(commercialData.contractEndDate as any).toISOString().split("T")[0]
            : "",
        source: prospectData ? (prospectData.source || "") : "",
        potential: prospectData ? (prospectData.potential || "") : "",
        probability: prospectData?.probability,
        conversionDate: prospectData?.conversionDate
            ? new Date(prospectData.conversionDate as any).toISOString().split("T")[0]
            : "",
        contact: prospectData ? (prospectData.contact || "") : "",
        familleProspect: prospectData ? (prospectData.familleProspect || "") : "",
    }
}

export function EditTierDialog({ tier, compact }: EditTierDialogProps) {
    const [open, setOpen] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [logoUrl, setLogoUrl] = useState<string | undefined>(getTierLogoUrl(tier))
    const { updateTier } = useTiersStore()

    const form = useForm<EditFormValues>({
        resolver: zodResolver(editSchema),
        defaultValues: tierToEditFormValues(tier),
    })

    useEffect(() => {
        if (!open) return
        setLogoUrl(getTierLogoUrl(tier))
        form.reset(tierToEditFormValues(tier))
    }, [open, tier, form])

    const watchedCatVente = form.watch("categoriesVente") || []

    const toggleCatVente = (value: string) => {
        const current = form.getValues("categoriesVente") || []
        const next = current.includes(value) ? current.filter(v => v !== value) : [...current, value]
        form.setValue("categoriesVente", next)
    }

    const onSubmit = async (values: EditFormValues) => {
        setIsSubmitting(true)
        try {
            await updateTier(tier.id, { ...values, logoUrl: logoUrl || values.logoUrl } as Partial<Tier>)
            setOpen(false)
            toast.success("Tiers mis à jour")
        } catch (error: any) {
            console.error("Error updating tier", error)
            toast.error(error?.message ?? "Impossible de mettre à jour le tiers")
        } finally {
            setIsSubmitting(false)
        }
    }

    const onInvalid = () => {
        toast.error("Corrigez les champs invalides (onglet Identité ou Contact) avant d'enregistrer.")
    }

    return (
        <>
            {compact ? (
                <Button variant="ghost" size="sm" onClick={() => setOpen(true)}>
                    <Edit2 className="h-3.5 w-3.5" />
                </Button>
            ) : (
                <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
                    <Edit2 className="mr-2 h-4 w-4" /> Modifier
                </Button>
            )}

            <TiersDraggableDialog
                isOpen={open}
                onClose={() => setOpen(false)}
                title={`Modifier – ${tier.name}`}
                width="w-[680px]"
            >
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit, onInvalid)} className="space-y-4">
                        <Tabs defaultValue="identite" className="w-full">
                            <TabsList className="grid w-full grid-cols-4">
                                <TabsTrigger value="identite">Identité</TabsTrigger>
                                <TabsTrigger value="contact">Contact</TabsTrigger>
                                <TabsTrigger value="specifique">{typeTabLabel[tier.type]}</TabsTrigger>
                                <TabsTrigger value="documents">Documents</TabsTrigger>
                            </TabsList>

                            {/* TAB 1 – IDENTITÉ */}
                            <TabsContent value="identite" className="space-y-4 pt-4">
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
                                        <FormLabel>Nom / Raison Sociale <span className="text-red-500">*</span></FormLabel>
                                        <FormControl><Input {...field} /></FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )} />
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="shortName" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nom court</FormLabel>
                                            <FormControl><Input placeholder="Abréviation" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormItem>
                                        <FormLabel className="text-xs text-gray-500">Code (auto-généré)</FormLabel>
                                        <div className="flex items-center h-9 px-3 rounded-md border border-gray-200 bg-gray-50 text-sm font-mono text-blue-700">
                                            {tier.code || '—'}
                                        </div>
                                    </FormItem>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="typeEntreprise" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Type d'entreprise</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="INDIVIDUAL">Individuel / Particulier</SelectItem>
                                                    <SelectItem value="COMPANY">Société / Entreprise</SelectItem>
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
                                                    {['SA', 'SARL', 'SAS', 'GIE', 'EURL', 'SNC', 'Individuel', 'Autre'].map(f => (
                                                        <SelectItem key={f} value={f}>{f}</SelectItem>
                                                    ))}
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="businessSector" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Secteur d'activité</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="COMMERCE">Commerce</SelectItem>
                                                    <SelectItem value="INDUSTRY">Industrie</SelectItem>
                                                    <SelectItem value="IT">Informatique / Tech</SelectItem>
                                                    <SelectItem value="FINANCE">Finance / Banque</SelectItem>
                                                    <SelectItem value="HEALTH">Santé</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="companySize" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Taille Entreprise</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    <SelectItem value="MICRO">Micro (&lt;10 employés)</SelectItem>
                                                    <SelectItem value="SME">PME (10-249)</SelectItem>
                                                    <SelectItem value="ETI">ETI (250-4999)</SelectItem>
                                                    <SelectItem value="LARGE">Grande (5000+)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="description" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Description</FormLabel>
                                        <FormControl><Textarea rows={2} {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </TabsContent>

                            {/* TAB 2 – CONTACT */}
                            <TabsContent value="contact" className="space-y-4 pt-4">
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="email" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Email</FormLabel>
                                            <FormControl><Input type="email" {...field} /></FormControl>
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
                                            <FormControl><Input {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="website" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Site Web</FormLabel>
                                            <FormControl><Input placeholder="https://" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="preferredChannel" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Canal préféré</FormLabel>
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
                                <FormField control={form.control} name="address" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Adresse</FormLabel>
                                        <FormControl><Input {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <FormField control={form.control} name="addressComplement" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Complément d'adresse</FormLabel>
                                        <FormControl><Input placeholder="BP, Quartier, Immeuble..." {...field} /></FormControl>
                                    </FormItem>
                                )} />
                                <div className="grid grid-cols-3 gap-4">
                                    <FormField control={form.control} name="city" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Ville</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Ville" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {CAMEROONIAN_CITIES.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="postalCode" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Code Postal</FormLabel>
                                            <FormControl><Input {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="country" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Pays</FormLabel>
                                            <Select onValueChange={field.onChange} value={field.value || ""}>
                                                <FormControl><SelectTrigger><SelectValue placeholder="Pays" /></SelectTrigger></FormControl>
                                                <SelectContent>
                                                    {COUNTRIES.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </FormItem>
                                    )} />
                                </div>
                            </TabsContent>

                            {/* TAB 3 – TYPE-SPECIFIC */}
                            <TabsContent value="specifique" className="space-y-4 pt-4">

                                {/* CLIENT */}
                                {tier.type === 'client' && (
                                    <>
                                        <SectionTitle>Profil Client</SectionTitle>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="segment" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Segment</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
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
                                                    <FormLabel>Type OHADA</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="ORDINARY">Ordinaire (411x)</SelectItem>
                                                            <SelectItem value="STATE">État / Administration (411x)</SelectItem>
                                                            <SelectItem value="GROUP">Groupe / Filiale (411x)</SelectItem>
                                                            <SelectItem value="DOUBTFUL">Douteux (416x)</SelectItem>
                                                            <SelectItem value="MISC">Divers (419x)</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="acquisitionChannel" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Canal d'acquisition</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="WEB">Site / Internet</SelectItem>
                                                            <SelectItem value="NETWORK">Réseau / Bouche-à-oreille</SelectItem>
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
                                                        <Input
                                                            type="number"
                                                            min={0}
                                                            value={field.value ?? ''}
                                                            onChange={e => field.onChange(e.target.value === '' ? undefined : Number(e.target.value))}
                                                        />
                                                    </FormControl>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <FormField control={form.control} name="vatSubject" render={({ field }) => (
                                            <FormItem className="flex items-center gap-3 rounded-md border p-3">
                                                <FormControl><Switch checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                                                <FormLabel className="!mt-0">Assujetti à la TVA</FormLabel>
                                            </FormItem>
                                        )} />
                                        <SectionTitle>Catégories de Vente</SectionTitle>
                                        <div className="grid grid-cols-2 gap-2">
                                            {CATEGORIES_VENTE.map(c => (
                                                <div key={c} className="flex items-center gap-2 p-2 rounded-md border border-gray-100 bg-gray-50">
                                                    <Checkbox
                                                        id={`edit-cv-${c}`}
                                                        checked={watchedCatVente.includes(c)}
                                                        onCheckedChange={() => toggleCatVente(c)}
                                                    />
                                                    <label htmlFor={`edit-cv-${c}`} className="text-sm text-gray-700 cursor-pointer">
                                                        {LABEL_CATEGORIE_TRANSACTION[c]}
                                                    </label>
                                                </div>
                                            ))}
                                        </div>
                                        <FormField control={form.control} name="notes" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Notes</FormLabel>
                                                <FormControl><Textarea rows={3} {...field} /></FormControl>
                                            </FormItem>
                                        )} />
                                    </>
                                )}

                                {/* FOURNISSEUR */}
                                {tier.type === 'fournisseur' && (
                                    <>
                                        <SectionTitle>Profil Fournisseur</SectionTitle>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="paymentMode" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Mode de paiement</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="TRANSFER">Virement bancaire</SelectItem>
                                                            <SelectItem value="CHECK">Chèque</SelectItem>
                                                            <SelectItem value="CASH">Espèces</SelectItem>
                                                            <SelectItem value="MOBILE_MONEY">Mobile Money</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="mainProductType" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Type de produit principal</FormLabel>
                                                    <FormControl><Input placeholder="Ex: Équipements, Matières premières..." {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="deliveryLeadTime" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Délai de livraison</FormLabel>
                                                    <FormControl><Input placeholder="Ex: 5-7 jours ouvrés" {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="conditionsPaiement" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Conditions de paiement</FormLabel>
                                                    <FormControl><Input placeholder="Ex: 30 jours net" {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <FormField control={form.control} name="certification" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Certification / Label qualité</FormLabel>
                                                <FormControl><Input placeholder="Ex: ISO 9001, CE..." {...field} /></FormControl>
                                            </FormItem>
                                        )} />
                                        <FormField control={form.control} name="notes" render={({ field }) => (
                                            <FormItem>
                                                <FormLabel>Notes</FormLabel>
                                                <FormControl><Textarea rows={3} {...field} /></FormControl>
                                            </FormItem>
                                        )} />
                                    </>
                                )}

                                {/* COMMERCIAL */}
                                {tier.type === 'commercial' && (
                                    <>
                                        <SectionTitle>Profil Commercial</SectionTitle>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="agentType" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Type Commercial</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="INTERNAL">Interne (salarié)</SelectItem>
                                                            <SelectItem value="EXTERNAL">Externe (prestataire)</SelectItem>
                                                            <SelectItem value="INDEPENDENT">Indépendant</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="matricule" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Matricule</FormLabel>
                                                    <FormControl><Input {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="commission" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Commission (%)</FormLabel>
                                                    <FormControl>
                                                        <Input
                                                            type="number"
                                                            min={0}
                                                            max={100}
                                                            value={field.value ?? ''}
                                                            onChange={e => field.onChange(e.target.value === '' ? undefined : Number(e.target.value))}
                                                        />
                                                    </FormControl>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="coveredZones" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Zones couvertes</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Zone géographique" /></SelectTrigger></FormControl>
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
                                        </div>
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
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="contractStartDate" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Début contrat</FormLabel>
                                                    <FormControl><Input type="date" {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="contractEndDate" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Fin contrat</FormLabel>
                                                    <FormControl><Input type="date" {...field} /></FormControl>
                                                </FormItem>
                                            )} />
                                        </div>
                                    </>
                                )}

                                {/* PROSPECT */}
                                {tier.type === 'prospect' && (
                                    <>
                                        <SectionTitle>Profil Prospect</SectionTitle>
                                        <div className="grid grid-cols-2 gap-4">
                                            <FormField control={form.control} name="source" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Source d'acquisition</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
                                                        <SelectContent>
                                                            <SelectItem value="WEBSITE">Site Web</SelectItem>
                                                            <SelectItem value="SOCIAL_NETWORK">Réseau Social</SelectItem>
                                                            <SelectItem value="EVENT">Salon / Événement</SelectItem>
                                                            <SelectItem value="RECOMMENDATION">Recommandation</SelectItem>
                                                        </SelectContent>
                                                    </Select>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="potential" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Potentiel</FormLabel>
                                                    <Select onValueChange={field.onChange} value={field.value || ""}>
                                                        <FormControl><SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger></FormControl>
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
                                                    <FormControl>
                                                        <Input
                                                            type="number"
                                                            min={0}
                                                            max={100}
                                                            value={field.value ?? ''}
                                                            onChange={e => field.onChange(e.target.value === '' ? undefined : Number(e.target.value))}
                                                        />
                                                    </FormControl>
                                                </FormItem>
                                            )} />
                                            <FormField control={form.control} name="conversionDate" render={({ field }) => (
                                                <FormItem>
                                                    <FormLabel>Date de conversion visée</FormLabel>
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
                                                <FormLabel>Notes prospect</FormLabel>
                                                <FormControl><Textarea rows={3} {...field} /></FormControl>
                                            </FormItem>
                                        )} />
                                    </>
                                )}
                            </TabsContent>

                            {/* TAB 4 – DOCUMENTS */}
                            <TabsContent value="documents" className="space-y-4 pt-4">
                                <SectionTitle>Identification Fiscale & Légale</SectionTitle>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="tradeRegistryNumber" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>N° Registre de Commerce</FormLabel>
                                            <FormControl><Input placeholder="RC/DLA/2024/A/XXXXX" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="taxNumber" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>N° Fiscal (NIU)</FormLabel>
                                            <FormControl><Input placeholder="MXXXXXXXX" {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <FormField control={form.control} name="nui" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>NUI</FormLabel>
                                            <FormControl><Input {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                    <FormField control={form.control} name="vatNumber" render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>N° TVA Intracommunautaire</FormLabel>
                                            <FormControl><Input placeholder="CMR..." {...field} /></FormControl>
                                        </FormItem>
                                    )} />
                                </div>
                                <FormField control={form.control} name="siret" render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>SIRET</FormLabel>
                                        <FormControl><Input placeholder="Optionnel" {...field} /></FormControl>
                                    </FormItem>
                                )} />
                            </TabsContent>
                        </Tabs>

                        <div className="flex justify-end gap-3 pt-2 border-t border-gray-100 mt-2">
                            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Annuler</Button>
                            <Button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white" disabled={isSubmitting}>
                                {isSubmitting ? "Enregistrement…" : "Enregistrer les modifications"}
                            </Button>
                        </div>
                    </form>
                </Form>
            </TiersDraggableDialog>
        </>
    )
}
