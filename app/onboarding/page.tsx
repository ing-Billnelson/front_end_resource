"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { BusinessActorsService } from "@/lib/services/BusinessActorsService"
import { OrganizationsService } from "@/lib/services/OrganizationsService"
import { UsersService } from "@/lib/services/UsersService"
import { OrganizationControllerService } from "@/lib/generated"
import { subscribeDefaultOrganizationServices } from "@/lib/services/OrganizationServicesSetup"
import { useAuthStore, waitForAuthHydration, getAuthToken, resolveTenantFromJwt } from "@/lib/stores/auth.store"
import { resolveOrganizationId } from "@/lib/auth/resolve-org"
import { AuthService } from "@/lib/services/AuthService"
import type { OrganizationResponse } from "@/lib/generated/models/OrganizationResponse"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import {
    Building2, User, CheckCircle2, AlertCircle, Loader2,
    Plus, ArrowRight, Sparkles, ChevronRight
} from "lucide-react"

// ── Schemas ────────────────────────────────────────────────────────────────
const actorSchema = z.object({
    name: z.string().min(2, "Nom requis (2 car. min)"),
    contactPhone: z.string().optional(),
    niu: z.string().optional(),
    tradeRegistryNumber: z.string().optional(),
    businessProfile: z.string().optional(),
})
type ActorForm = z.infer<typeof actorSchema>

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

// ── Step machine ────────────────────────────────────────────────────────────
type Step = 'checking' | 'select' | 'actor' | 'org' | 'done'

// ── Page ────────────────────────────────────────────────────────────────────
export default function OnboardingPage() {
    const router = useRouter()
    const { user } = useAuthStore()
    const [step, setStep] = useState<Step>('checking')
    const [error, setError] = useState<string | null>(null)
    const [existingOrgs, setExistingOrgs] = useState<OrganizationResponse[]>([])
    const [ready, setReady] = useState(false)

    useEffect(() => {
        ;(async () => {
            await waitForAuthHydration()
            const token = getAuthToken()
            if (!token) {
                router.replace('/')
                return
            }

            await AuthService.bootstrapSession()
            resolveTenantFromJwt()

            // 1. Does the user have existing organizations?
            try {
                const res = await OrganizationControllerService.listMyOrganizations()
                const orgs = (res?.data ?? []) as OrganizationResponse[]
                if (orgs.length > 0) {
                    setExistingOrgs(orgs)
                    setStep('select')
                    setReady(true)
                    return
                }
            } catch {
                // If list fails, fall through to creation flow
            }

            // 2. No orgs — check if business actor profile exists
            try {
                await BusinessActorsService.getMyProfile1()
                setStep('org')
            } catch {
                setStep('actor')
            }
            setReady(true)
        })()
    }, [router])

    const handleSelectOrg = (org: OrganizationResponse) => {
        if (!org.id) return
        useAuthStore.getState().setOrganizationId(org.id)
        router.replace('/dashboard')
    }

    const handleCreateNew = () => {
        // Check actor profile before going to org step
        BusinessActorsService.getMyProfile1()
            .then(() => setStep('org'))
            .catch(() => setStep('actor'))
    }

    if (!ready || step === 'checking') {
        return (
            <div className="min-h-screen flex items-center justify-center bg-[#f6f8fc]">
                <div className="flex flex-col items-center gap-3">
                    <Loader2 className="h-6 w-6 animate-spin text-primary" />
                    <p className="text-muted-foreground text-sm">Chargement de votre espace…</p>
                </div>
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
                        {user?.firstName ? `Bonjour ${user.firstName} —` : ''}{' '}
                        {step === 'select'
                            ? 'Choisissez votre espace de travail.'
                            : 'Configurez votre espace de travail pour commencer.'}
                    </p>
                </div>

                {step !== 'select' && (
                    <div className="flex items-center justify-center gap-3">
                        <StepIndicator n={1} label="Profil" active={step === 'actor'} done={step === 'org'} icon={<User className="h-4 w-4" />} />
                        <div className="h-px w-8 bg-border" />
                        <StepIndicator n={2} label="Organisation" active={step === 'org'} done={false} icon={<Building2 className="h-4 w-4" />} />
                    </div>
                )}

                {error && (
                    <div className="flex items-start gap-2 bg-red-50 border border-red-200 rounded-lg px-3 py-2.5 text-sm text-red-700">
                        <AlertCircle className="h-4 w-4 flex-shrink-0 mt-0.5" />
                        <span>{error}</span>
                    </div>
                )}

                {step === 'select' && (
                    <OrgSelectStep
                        orgs={existingOrgs}
                        onSelect={handleSelectOrg}
                        onCreateNew={handleCreateNew}
                    />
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

// ── Org Selection Step ───────────────────────────────────────────────────────
function OrgSelectStep({
    orgs,
    onSelect,
    onCreateNew,
}: {
    orgs: OrganizationResponse[]
    onSelect: (org: OrganizationResponse) => void
    onCreateNew: () => void
}) {
    return (
        <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700">Vos espaces de travail</p>
            {orgs.map((org) => (
                <button
                    key={org.id}
                    onClick={() => onSelect(org)}
                    className="w-full text-left group"
                >
                    <Card className="border hover:border-primary hover:shadow-sm transition-all cursor-pointer">
                        <CardContent className="p-4 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                                    <Building2 className="h-5 w-5 text-primary" />
                                </div>
                                <div className="min-w-0">
                                    <p className="font-medium text-sm truncate">
                                        {org.shortName ?? org.longName ?? org.displayName ?? org.code ?? org.id}
                                    </p>
                                    {org.legalForm && (
                                        <p className="text-xs text-muted-foreground">{org.legalForm}</p>
                                    )}
                                    <div className="flex flex-wrap gap-1 mt-1">
                                        {org.organizationType && (
                                            <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                                                {org.organizationType.replace(/_/g, ' ')}
                                            </Badge>
                                        )}
                                        {org.isActive === false && (
                                            <Badge variant="outline" className="text-[10px] px-1.5 py-0 text-orange-600 border-orange-300 bg-orange-50">
                                                Inactive
                                            </Badge>
                                        )}
                                    </div>
                                </div>
                            </div>
                            <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors flex-shrink-0" />
                        </CardContent>
                    </Card>
                </button>
            ))}

            {/* Upgrade / subscription callout */}
            <div className="rounded-lg border border-amber-200 bg-amber-50 p-3 flex items-start gap-2.5">
                <Sparkles className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-amber-800">
                    <p className="font-medium">Débloquez plus de services</p>
                    <p className="text-xs text-amber-700 mt-0.5">
                        CRM, Ventes, Stocks, Comptabilité… Activez les services dont vous avez besoin depuis les paramètres de votre organisation.
                    </p>
                </div>
            </div>

            <div className="pt-1">
                <Button
                    variant="outline"
                    className="w-full border-dashed text-muted-foreground hover:text-primary hover:border-primary"
                    onClick={onCreateNew}
                >
                    <Plus className="h-4 w-4 mr-2" />
                    Créer une nouvelle organisation
                </Button>
            </div>
        </div>
    )
}

// ── Step Indicator ───────────────────────────────────────────────────────────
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

// ── Actor creation helpers ───────────────────────────────────────────────────
function buildActorCode(name: string): string {
    const slug = name
        .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
        .toUpperCase().replace(/[^A-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '').slice(0, 20) || 'ACTOR'
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase()
    return `${slug}-${suffix}`
}

// ── Actor Step ───────────────────────────────────────────────────────────────
function ActorStep({ onSuccess, onError }: { onSuccess: () => void; onError: (msg: string) => void }) {
    const router = useRouter()
    const [saving, setSaving] = useState(false)
    const form = useForm<ActorForm>({
        resolver: zodResolver(actorSchema),
        defaultValues: { name: '', contactPhone: '', niu: '', tradeRegistryNumber: '', businessProfile: '' },
    })

    const handleSubmit = async (values: ActorForm) => {
        setSaving(true)
        try {
            if (!getAuthToken()) {
                onError('Session expirée. Reconnectez-vous pour continuer.')
                router.replace('/')
                return
            }
            await AuthService.bootstrapSession()
            resolveTenantFromJwt()

            const created = await BusinessActorsService.onboard({
                name: values.name,
                code: buildActorCode(values.name),
                contactPhone: values.contactPhone || undefined,
                niu: values.niu || undefined,
                tradeRegistryNumber: values.tradeRegistryNumber || undefined,
                businessProfile: values.businessProfile || undefined,
                isActive: true,
            })
            // BA creation response contains tenantId — store it immediately
            const tenantId: string | undefined = (created as any)?.tenantId ?? undefined
            if (tenantId && !useAuthStore.getState().tenantId) {
                useAuthStore.getState().setTenantId(tenantId)
            }
            try {
                const { user } = useAuthStore.getState()
                await UsersService.updateOnboarding({ step: 1, status: 'IN_PROGRESS' })
                await UsersService.updateIdentityOnboarding({
                    accountType: 'BUSINESS',
                    businessType: 'SERVICES',
                    step: 1,
                    status: 'IN_PROGRESS',
                    data: {
                        tradeName: values.name,
                        contactPhone: values.contactPhone,
                        niu: values.niu,
                        tradeRegistryNumber: values.tradeRegistryNumber,
                        businessProfile: values.businessProfile,
                    },
                })
            } catch {
                // Non-blocking — le profil acteur est déjà créé côté backend.
            }
            onSuccess()
        } catch (e: any) {
            if (e?.status === 409) {
                onSuccess()
            } else if (e?.status === 401 || e?.status === 403) {
                onError('Session expirée ou accès refusé. Reconnectez-vous.')
                router.replace('/')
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
                                <FormMessage className="flex items-center gap-1 text-xs" />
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

// ── Org creation helpers ─────────────────────────────────────────────────────
function buildOrganizationCode(name: string): string {
    const slug = name
        .normalize('NFD').replace(/[̀-ͯ]/g, '')
        .toUpperCase().replace(/[^A-Z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '').slice(0, 20) || 'ORG'
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase()
    return `${slug}-${suffix}`
}

// ── Org Creation Step ────────────────────────────────────────────────────────
function OrgStep({ onSuccess, onError }: { onSuccess: () => Promise<void>; onError: (msg: string) => void }) {
    const [saving, setSaving] = useState(false)
    const { user, setAuth, token, tenantId } = useAuthStore()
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
                    // Extract tenantId from plan response if not already in store
                    const upgradedTenantId: string | undefined =
                        (upgraded as any)?.tenantId ?? tenantId ?? undefined
                    setAuth(token, {
                        ...user,
                        plan: (upgraded.plan as 'FREE_TIER' | 'FREELANCE' | 'PROFESSIONAL') ?? 'FREELANCE',
                    }, upgradedTenantId)
                }
            }
            const profile = await BusinessActorsService.getMyProfile1()
            const businessActorId = profile?.id
            // Also grab tenantId from BA profile if still missing
            const baTenantId: string | undefined = (profile as any)?.tenantId ?? undefined
            if (baTenantId && !useAuthStore.getState().tenantId) {
                useAuthStore.getState().setTenantId(baTenantId)
            }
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

            const orgId: string = (org as any)?.id ?? (org as any)?.organizationId
            // Extract tenantId from org creation response — the most reliable source
            const orgTenantId: string | undefined = (org as any)?.tenantId ?? undefined
            if (orgTenantId && !useAuthStore.getState().tenantId) {
                useAuthStore.getState().setTenantId(orgTenantId)
            }
            if (orgId) {
                useAuthStore.getState().setOrganizationId(orgId)
                try {
                    await subscribeDefaultOrganizationServices(orgId)
                } catch {
                    // Non-blocking — l'utilisateur pourra activer les services depuis l'UI.
                }
            }

            try {
                await UsersService.updateOnboarding({ step: 2, status: 'IN_PROGRESS' })
                await UsersService.updateIdentityOnboarding({
                    accountType: 'BUSINESS',
                    step: 2,
                    status: 'IN_PROGRESS',
                    data: {
                        organizationName: values.name,
                        legalForm: values.legalForm,
                        taxNumber: values.taxNumber,
                    },
                })
            } catch {
                // Non-blocking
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
                            {saving
                                ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Création en cours…</>
                                : "Créer l'organisation"}
                        </Button>
                    </form>
                </Form>
            </CardContent>
        </Card>
    )
}
