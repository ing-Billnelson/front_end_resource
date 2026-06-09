"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { BusinessActorsService } from "@/lib/services/BusinessActorsService"
import { OrganizationsService } from "@/lib/services/OrganizationsService"
import { UsersService } from "@/lib/services/UsersService"
import { subscribeOrganizationService } from "@/lib/api"
import { useAuthStore } from "@/lib/stores/auth.store"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Building2, User, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"

// ── Step 1: Business Actor ─────────────────────────────────────────────────
const actorSchema = z.object({
    name: z.string().min(2, "Nom requis (2 car. min)"),
    contactPhone: z.string().optional(),
    niu: z.string().optional(),
    tradeRegistryNumber: z.string().optional(),
    businessProfile: z.string().optional(),
})
type ActorForm = z.infer<typeof actorSchema>

// ── Step 2: Organization ───────────────────────────────────────────────────
const orgSchema = z.object({
    name: z.string().min(2, "Nom requis (2 car. min)"),
    legalForm: z.string().optional(),
    email: z.string().email("Email invalide").optional().or(z.literal("")),
    taxNumber: z.string().optional(),
    capitalShare: z.string().optional(),
    websiteUrl: z.string().url("URL invalide").optional().or(z.literal("")),
    description: z.string().optional(),
})
type OrgForm = z.infer<typeof orgSchema>

type Step = 'checking' | 'actor' | 'org' | 'done'

export default function OnboardingPage() {
    const router = useRouter()
    const { isAuthenticated, user } = useAuthStore()
    const [step, setStep] = useState<Step>('checking')
    const [error, setError] = useState<string | null>(null)

    useEffect(() => {
        if (!isAuthenticated) {
            router.replace('/')
            return
        }
        BusinessActorsService.getMyProfile1()
            .then(() => setStep('org'))
            .catch(() => setStep('actor'))
    }, [isAuthenticated, router])

    if (step === 'checking') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f6f8fc]">
                <p className="text-muted-foreground text-sm">Chargement...</p>
            </div>
        )
    }

    if (step === 'done') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f6f8fc]">
                <div className="text-center space-y-3">
                    <CheckCircle2 className="h-12 w-12 text-green-600 mx-auto" />
                    <h2 className="text-xl font-bold">Organisation créée avec succès !</h2>
                    <p className="text-muted-foreground text-sm">Redirection en cours…</p>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-[#f6f8fc] p-4">
            <div className="w-full max-w-lg space-y-6">
                <div className="text-center">
                    <h1 className="text-2xl font-bold">Bienvenue sur ComOps</h1>
                    <p className="text-muted-foreground text-sm mt-1">
                        {user?.firstName ? `Bonjour ${user.firstName}, configurez` : 'Configurez'} votre espace de travail pour commencer.
                    </p>
                </div>

                <div className="flex items-center justify-center gap-3">
                    <StepIndicator n={1} label="Profil" active={step === 'actor'} done={step === 'org'} icon={<User className="h-4 w-4" />} />
                    <div className="h-px w-8 bg-border" />
                    <StepIndicator n={2} label="Organisation" active={step === 'org'} done={false} icon={<Building2 className="h-4 w-4" />} />
                </div>

                {error && (
                    <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-700">
                        <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                        <span>{error}</span>
                    </div>
                )}

                {step === 'actor' && (
                    <ActorStep
                        onSuccess={() => { setError(null); setStep('org') }}
                        onError={setError}
                    />
                )}
                {step === 'org' && (
                    <OrgStep
                        onSuccess={async () => {
                            setStep('done')
                            await resolveOrganizationId()
                            router.replace('/dashboard')
                        }}
                        onError={setError}
                    />
                )}
            </div>
        </div>
    )
}

function StepIndicator({ n, label, active, done, icon }: {
    n: number; label: string; active: boolean; done: boolean; icon: React.ReactNode
}) {
    return (
        <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium border transition-colors ${
            active ? 'bg-primary text-primary-foreground border-primary' :
            done   ? 'bg-green-100 text-green-700 border-green-300' :
                     'bg-white text-muted-foreground border-border'
        }`}>
            {icon}
            <span>{n}. {label}</span>
        </div>
    )
}

function ActorStep({ onSuccess, onError }: { onSuccess: () => void; onError: (msg: string) => void }) {
    const [saving, setSaving] = useState(false)
    const form = useForm<ActorForm>({
        resolver: zodResolver(actorSchema),
        defaultValues: { name: '', contactPhone: '', niu: '', tradeRegistryNumber: '', businessProfile: '' },
    })

    const handleSubmit = async (values: ActorForm) => {
        setSaving(true)
        try {
            await BusinessActorsService.onboard({
                name: values.name,
                contactPhone: values.contactPhone || undefined,
                niu: values.niu || undefined,
                tradeRegistryNumber: values.tradeRegistryNumber || undefined,
                businessProfile: values.businessProfile || undefined,
            })
            onSuccess()
        } catch (e: any) {
            if (e?.status === 409) {
                onSuccess()
            } else {
                onError(e?.message ?? "Erreur lors de la création du profil")
            }
        } finally {
            setSaving(false)
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                    <User className="h-4 w-4" /> Votre profil professionnel
                </CardTitle>
                <CardDescription>Ces informations identifient votre entreprise ou votre activité.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} noValidate className="space-y-4">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nom de l'entreprise / du porteur <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="Ex: Andegue Consulting" {...field} /></FormControl>
                                <FormMessage className="flex items-center gap-1 text-xs"><AlertCircle className="h-3 w-3" /></FormMessage>
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="contactPhone" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Téléphone professionnel</FormLabel>
                                <FormControl><Input placeholder="+237 6XX XX XX XX" {...field} /></FormControl>
                            </FormItem>
                        )} />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name="niu" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>NIU fiscal</FormLabel>
                                    <FormControl><Input placeholder="M123456789" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="tradeRegistryNumber" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>N° RCCM</FormLabel>
                                    <FormControl><Input placeholder="RC/DLA/2024/..." {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </div>
                        <FormField control={form.control} name="businessProfile" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Description de l'activité</FormLabel>
                                <FormControl><Input placeholder="Ex: Conseil en gestion et transformation digitale" {...field} /></FormControl>
                            </FormItem>
                        )} />
                        <Button type="submit" className="w-full" disabled={saving}>
                            {saving ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Enregistrement…</> : "Continuer →"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    )
}

function buildOrganizationCode(name: string): string {
    const slug = name
        .normalize('NFD').replace(/[̀-ͯ]/g, '')
        .toUpperCase().replace(/[^A-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '').slice(0, 20) || 'ORG'
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase()
    return `${slug}-${suffix}`
}

function OrgStep({ onSuccess, onError }: { onSuccess: () => Promise<void>; onError: (msg: string) => void }) {
    const [saving, setSaving] = useState(false)
    const { user, setAuth, token } = useAuthStore()
    const form = useForm<OrgForm>({
        resolver: zodResolver(orgSchema),
        defaultValues: { name: '', legalForm: '', email: '', taxNumber: '', capitalShare: '', websiteUrl: '', description: '' },
    })

    const handleSubmit = async (values: OrgForm) => {
        setSaving(true)
        try {
            if (user?.plan === 'FREE_TIER') {
                const upgraded = await UsersService.updateMyPlan({ plan: 'FREELANCE' })
                if (token && upgraded) {
                    setAuth(token, {
                        ...user,
                        plan: (upgraded.plan as 'FREE_TIER' | 'FREELANCE' | 'PROFESSIONAL') ?? 'FREELANCE',
                    })
                }
            }
            const profile = await BusinessActorsService.getMyProfile1()
            const businessActorId = profile?.id
            if (!businessActorId) {
                throw new Error("Profil professionnel introuvable — recommencez l'étape précédente.")
            }
            const code = buildOrganizationCode(values.name)
            const org = await OrganizationsService.createOrganization({
                businessActorId,
                code,
                organizationType: 'PRIVATE_COMPANY',
                shortName: values.name,
                longName: values.name,
                email: values.email || undefined,
                legalForm: values.legalForm || undefined,
                taxNumber: values.taxNumber || undefined,
                capitalShare: values.capitalShare ? Number(values.capitalShare) : undefined,
                websiteUrl: values.websiteUrl || undefined,
                description: values.description || undefined,
                isActive: true,
            } as any)

            // Subscribe HRM service — required before /api/employees routes
            const orgId: string = (org as any)?.id ?? (org as any)?.organizationId
            if (orgId) {
                try {
                    await subscribeOrganizationService(orgId, {
                        serviceCode: 'HRM',
                        requestQuotaLimit: 10000,
                        requestQuotaWindowSeconds: 60,
                    })
                } catch {
                    // Non-blocking — HRM subscription failure should not block onboarding
                }
            }

            await onSuccess()
        } catch (e: any) {
            onError(e?.message ?? "Erreur lors de la création de l'organisation")
            setSaving(false)
        }
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle className="text-base flex items-center gap-2">
                    <Building2 className="h-4 w-4" /> Votre organisation
                </CardTitle>
                <CardDescription>Créez l'espace de travail de votre équipe.</CardDescription>
            </CardHeader>
            <CardContent>
                <Form {...form}>
                    <form onSubmit={form.handleSubmit(handleSubmit)} noValidate className="space-y-4">
                        <FormField control={form.control} name="name" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Nom de l'organisation <span className="text-red-500">*</span></FormLabel>
                                <FormControl><Input placeholder="Ex: ComOps Cameroun" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name="legalForm" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Forme juridique</FormLabel>
                                    <FormControl><Input placeholder="SARL, SA, ETS…" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="capitalShare" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Capital (FCFA)</FormLabel>
                                    <FormControl><Input type="number" placeholder="1000000" {...field} /></FormControl>
                                </FormItem>
                            )} />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <FormField control={form.control} name="taxNumber" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>NIU / Numéro fiscal</FormLabel>
                                    <FormControl><Input placeholder="M123456789" {...field} /></FormControl>
                                </FormItem>
                            )} />
                            <FormField control={form.control} name="email" render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Email de contact</FormLabel>
                                    <FormControl><Input type="email" placeholder="contact@entreprise.com" {...field} /></FormControl>
                                    <FormMessage />
                                </FormItem>
                            )} />
                        </div>
                        <FormField control={form.control} name="websiteUrl" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Site web</FormLabel>
                                <FormControl><Input placeholder="https://votre-entreprise.com" {...field} /></FormControl>
                                <FormMessage />
                            </FormItem>
                        )} />
                        <FormField control={form.control} name="description" render={({ field }) => (
                            <FormItem>
                                <FormLabel>Description</FormLabel>
                                <FormControl><Input placeholder="Brève description de l'organisation…" {...field} /></FormControl>
                            </FormItem>
                        )} />
                        <Button type="submit" className="w-full" disabled={saving}>
                            {saving ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Création en cours…</> : "Créer l'organisation"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    )
}
