"use client"

import { useState, useEffect, useCallback, useRef } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
    LogOut, Loader2, AlertCircle, CheckCircle2,
    User, CreditCard, FolderOpen, Activity, Lock,
    LayoutDashboard, Download, FileText,
    Clock, Building2, Package, Briefcase, Target,
    RefreshCw, Menu, ChevronRight, Banknote, FileSpreadsheet, Truck, Receipt, X, Save, Camera,
} from "lucide-react"
import {
    PortalService,
    PortalProfile, PortalDashboard, PortalBankAccount,
    PortalDocument, PortalActivity,
} from "@/lib/services/PortalService"
import { AuthService } from "@/lib/services/AuthService"
import { extractStoredFileId, toBackendFileUri } from "@/lib/display/file-id"
import { proxyAssetUrl } from "@/lib/api"
import { toast } from "sonner"
import {
    PORTAL_TABS_BY_TIER,
    PORTAL_TAB_LABELS,
    type PortalTab,
    type PortalTierType,
} from "@/lib/portal/config"
import { clearPortalSession, getPortalSession } from "@/lib/portal/session"
import { InvoicesTab } from "@/components/tiers/tabs/InvoicesTab"
import { PaymentsTab } from "@/components/tiers/tabs/PaymentsTab"
import { PortalCommercialDocumentsTab } from "@/components/portal/portal-commercial-documents-tab"

// ─── Public types ─────────────────────────────────────────────────────────────

export type { PortalTierType }

export interface PortalContext {
    dashboard: PortalDashboard | null
    profile: PortalProfile | null
    bankAccounts: PortalBankAccount[]
    documents: PortalDocument[]
    activities: PortalActivity[]
    token: string
}

// ─── Internal types ───────────────────────────────────────────────────────────

interface PortalShellProps {
    tierType: PortalTierType
    renderDashboardExtras?: (ctx: PortalContext) => React.ReactNode
}

type Tab = PortalTab

const TAB_ICONS: Record<PortalTab, React.ElementType> = {
    dashboard: LayoutDashboard,
    factures: Receipt,
    paiements: Banknote,
    devis: FileSpreadsheet,
    bons_livraison: Truck,
    profile: User,
    banks: CreditCard,
    documents: FolderOpen,
    activities: Activity,
    security: Lock,
}

// ─── Config ───────────────────────────────────────────────────────────────────

/** Palette alignée sur le thème app Google (#1a73e8 / Material). */
const TIER_CFG = {
    client: {
        label: 'Client', Icon: Building2,
        accent: 'text-[#1a73e8]',
        iconBg: 'bg-[#e8f0fe]', iconText: 'text-[#1a73e8]',
        badge: 'bg-[#e8f0fe] text-[#1a73e8] border-[#d2e3fc]',
        navActive: 'bg-[#e8f0fe] text-[#174ea6]',
        completenessOk: 'bg-[#e8f0fe] text-[#1a73e8]',
        avatarFrom: 'from-[#1a73e8]', avatarTo: 'to-[#174ea6]',
        btn: 'bg-[#1a73e8] hover:bg-[#174ea6]',
    },
    fournisseur: {
        label: 'Fournisseur', Icon: Package,
        accent: 'text-[#1a73e8]',
        iconBg: 'bg-[#e8f0fe]', iconText: 'text-[#1a73e8]',
        badge: 'bg-[#e8f0fe] text-[#1a73e8] border-[#d2e3fc]',
        navActive: 'bg-[#e8f0fe] text-[#174ea6]',
        completenessOk: 'bg-[#e8f0fe] text-[#1a73e8]',
        avatarFrom: 'from-[#1a73e8]', avatarTo: 'to-[#174ea6]',
        btn: 'bg-[#1a73e8] hover:bg-[#174ea6]',
    },
    commercial: {
        label: 'Commercial', Icon: Briefcase,
        accent: 'text-[#1a73e8]',
        iconBg: 'bg-[#e8f0fe]', iconText: 'text-[#1a73e8]',
        badge: 'bg-[#e8f0fe] text-[#1a73e8] border-[#d2e3fc]',
        navActive: 'bg-[#e8f0fe] text-[#174ea6]',
        completenessOk: 'bg-[#e8f0fe] text-[#1a73e8]',
        avatarFrom: 'from-[#1a73e8]', avatarTo: 'to-[#174ea6]',
        btn: 'bg-[#1a73e8] hover:bg-[#174ea6]',
    },
    prospect: {
        label: 'Prospect', Icon: Target,
        accent: 'text-[#1a73e8]',
        iconBg: 'bg-[#e8f0fe]', iconText: 'text-[#1a73e8]',
        badge: 'bg-[#e8f0fe] text-[#1a73e8] border-[#d2e3fc]',
        navActive: 'bg-[#e8f0fe] text-[#174ea6]',
        completenessOk: 'bg-[#e8f0fe] text-[#1a73e8]',
        avatarFrom: 'from-[#1a73e8]', avatarTo: 'to-[#174ea6]',
        btn: 'bg-[#1a73e8] hover:bg-[#174ea6]',
    },
} as const

const DOC_TYPE_LABELS: Record<string, string> = {
    REGISTRE_COMMERCE: 'Registre de commerce',
    STATUTS: 'Statuts',
    CARTE_CONTRIBUABLE: 'Carte contribuable',
    POUVOIR_SIGNATAIRE: 'Pouvoir signataire',
    CONTRAT: 'Contrat',
    BILAN_FINANCIER: 'Bilan financier',
    IDENTIFICATION: 'Identification',
    AUTRE: 'Autre',
}

const ACTIVITY_STATUS = {
    PENDING:   { label: 'En attente', cls: 'bg-orange-100 text-orange-700' },
    DONE:      { label: 'Terminé',    cls: 'bg-green-100 text-green-700'   },
    CANCELLED: { label: 'Annulé',     cls: 'bg-red-100 text-red-700'       },
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const fmt = (n?: number, currency?: string) =>
    n === undefined || n === null ? '—' : `${n.toLocaleString('fr-FR')} ${currency || 'XAF'}`

const fmtDate = (d?: string) =>
    d ? new Date(d).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'

// ─── PortalAvatar – fetches protected image with portal token ─────────────────

function PortalAvatar({
    src, name, size, portalToken, className = '',
}: {
    src?: string | null
    name: string
    size: number
    portalToken: string
    className?: string
}) {
    const [blobUrl, setBlobUrl] = useState<string | null>(null)

    useEffect(() => {
        if (!src) { setBlobUrl(null); return }
        let objectUrl = ''
        const fullUrl = src.startsWith('http') ? src : proxyAssetUrl(src)
        fetch(fullUrl, { headers: { Authorization: `Bearer ${portalToken}` } })
            .then(r => r.ok ? r.blob() : null)
            .then(b => { if (b) { objectUrl = URL.createObjectURL(b); setBlobUrl(objectUrl) } })
            .catch(() => {})
        return () => { if (objectUrl) URL.revokeObjectURL(objectUrl) }
    }, [src, portalToken])

    const initials = name.trim().split(/\s+/).map(w => w[0] || '').slice(0, 2).join('').toUpperCase() || '?'

    return (
        <div
            className={`rounded-full overflow-hidden flex items-center justify-center flex-shrink-0 ${className}`}
            style={{ width: size, height: size }}
        >
            {blobUrl ? (
                <img src={blobUrl} alt={name} className="w-full h-full object-cover" />
            ) : (
                <div
                    className="w-full h-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-bold"
                    style={{ fontSize: size * 0.36 }}
                >
                    {initials}
                </div>
            )}
        </div>
    )
}

// ─── OrgLogo ──────────────────────────────────────────────────────────────────

function useAuthedImageUrl(src: string | null | undefined, portalToken: string) {
    const [blobUrl, setBlobUrl] = useState<string | null>(null)

    useEffect(() => {
        if (!src) {
            setBlobUrl(null)
            return
        }
        let objectUrl = ''
        let cancelled = false
        const fullUrl = src.startsWith('http') ? src : proxyAssetUrl(src)
        fetch(fullUrl, { headers: { Authorization: `Bearer ${portalToken}` } })
            .then(r => r.ok ? r.blob() : null)
            .then(b => {
                if (!b || cancelled) return
                objectUrl = URL.createObjectURL(b)
                setBlobUrl(objectUrl)
            })
            .catch(() => {})
        return () => {
            cancelled = true
            if (objectUrl) URL.revokeObjectURL(objectUrl)
        }
    }, [src, portalToken])

    return blobUrl
}

function OrgLogo({ src, name, portalToken }: { src?: string | null; name: string; portalToken: string }) {
    const blobUrl = useAuthedImageUrl(src, portalToken)

    if (blobUrl) return <img src={blobUrl} alt={name} className="h-7 w-7 rounded-lg object-contain" />
    return (
        <div className="h-7 w-7 rounded-lg bg-gradient-to-br from-blue-600 to-indigo-700 flex items-center justify-center">
            <Building2 className="h-4 w-4 text-white" />
        </div>
    )
}

/** Cover image = organisation logo (Facebook-style banner). */
function OrgCover({
    src, name, portalToken, fallbackClassName,
}: {
    src?: string | null
    name: string
    portalToken: string
    fallbackClassName: string
}) {
    const blobUrl = useAuthedImageUrl(src, portalToken)

    return (
        <div className={`relative w-full h-44 sm:h-52 overflow-hidden ${fallbackClassName}`}>
            {blobUrl ? (
                <>
                    <img
                        src={blobUrl}
                        alt={name}
                        className="absolute inset-0 h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
                </>
            ) : (
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                    <Building2 className="h-16 w-16 text-white" />
                </div>
            )}
        </div>
    )
}

// ─── InfoRow ──────────────────────────────────────────────────────────────────

function InfoRow({ label, value }: { label: string; value?: React.ReactNode }) {
    return (
        <div className="flex items-start justify-between py-2.5 border-b border-gray-50 last:border-0 gap-4">
            <span className="text-xs font-medium text-gray-400 shrink-0 w-44">{label}</span>
            <span className="text-sm text-gray-800 text-right">{value ?? <span className="text-gray-300 text-xs">—</span>}</span>
        </div>
    )
}

// ─── StatCard ─────────────────────────────────────────────────────────────────

function StatCard({ label, value, icon }: { label: string; value: React.ReactNode; icon?: React.ReactNode }) {
    return (
        <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm p-5">
            <div className="flex items-center justify-between mb-1.5">
                <p className="text-xs font-medium text-gray-400 uppercase tracking-wide">{label}</p>
                {icon && <div className="text-gray-300">{icon}</div>}
            </div>
            <p className="text-2xl font-bold text-gray-900 leading-tight">{value}</p>
        </div>
    )
}

// ─── PortalShell ─────────────────────────────────────────────────────────────

export function PortalShell({ tierType, renderDashboardExtras }: PortalShellProps) {
    const router = useRouter()
    const cfg = TIER_CFG[tierType]
    const navTabs = PORTAL_TABS_BY_TIER[tierType]

    // ── Auth & data ────────────────────────────────────────────────────────
    const [token,        setToken]        = useState<string | null>(null)
    const [tierId,       setTierId]       = useState('')
    const [tierName,     setTierName]     = useState('')
    const [isLoading,    setIsLoading]    = useState(true)
    const [error,        setError]        = useState<string | null>(null)
    const [dashboard,    setDashboard]    = useState<PortalDashboard | null>(null)
    const [profile,      setProfile]      = useState<PortalProfile | null>(null)
    const [bankAccounts, setBankAccounts] = useState<PortalBankAccount[]>([])
    const [documents,    setDocuments]    = useState<PortalDocument[]>([])
    const [activities,   setActivities]   = useState<PortalActivity[]>([])
    const [orgInfo,      setOrgInfo]      = useState<{ name?: string; logoUrl?: string } | null>(null)

    // ── UI ─────────────────────────────────────────────────────────────────
    const [activeTab,   setActiveTab]   = useState<Tab>('dashboard')
    const [sidebarOpen, setSidebarOpen] = useState(false)

    // ── Profile edition (S2) ─────────────────────────────────────────────────
    const [profileDraft, setProfileDraft] = useState<Partial<PortalProfile>>({})
    const [isSavingProfile, setIsSavingProfile] = useState(false)
    const [isUploadingLogo, setIsUploadingLogo] = useState(false)
    const logoInputRef = useRef<HTMLInputElement>(null)

    useEffect(() => {
        if (!profile) return
        setProfileDraft({
            phoneNumber: profile.phoneNumber ?? '',
            website: profile.website ?? '',
            address: profile.address ?? '',
            addressComplement: profile.addressComplement ?? '',
            postalCode: profile.postalCode ?? '',
            city: profile.city ?? '',
            country: profile.country ?? '',
            notes: profile.notes ?? '',
            logoUri: profile.logoUri ?? profile.logoUrl,
            logoId: profile.logoId,
        })
    }, [profile])

    const handleSaveProfile = useCallback(async () => {
        if (!token) return
        setIsSavingProfile(true)
        try {
            const updated = await PortalService.updateProfile(token, {
                phoneNumber: profileDraft.phoneNumber,
                website: profileDraft.website,
                address: profileDraft.address,
                addressComplement: profileDraft.addressComplement,
                postalCode: profileDraft.postalCode,
                city: profileDraft.city,
                country: profileDraft.country,
                notes: profileDraft.notes,
                logoId: profileDraft.logoId,
                logoUri: profileDraft.logoUri,
            })
            setProfile(updated)
            toast.success('Profil mis à jour')
        } catch (err: any) {
            toast.error(err?.message || 'Impossible de mettre à jour le profil')
        } finally {
            setIsSavingProfile(false)
        }
    }, [token, profileDraft])

    const handlePortalLogoUpload = useCallback(async (file: File) => {
        if (!token) return
        if (!file.type.startsWith('image/')) {
            toast.error('Choisissez une image (JPEG, PNG, WebP)')
            return
        }
        if (file.size > 2 * 1024 * 1024) {
            toast.error("L'image ne doit pas dépasser 2 Mo")
            return
        }
        setIsUploadingLogo(true)
        try {
            const formData = new FormData()
            formData.append('file', file)
            const tenantId = typeof window !== 'undefined' ? localStorage.getItem('portalTenantId') : null
            const res = await fetch(proxyAssetUrl('/api/files'), {
                method: 'POST',
                headers: {
                    Authorization: `Bearer ${token}`,
                    ...(tenantId ? { 'X-Tenant-Id': tenantId } : {}),
                },
                body: formData,
            })
            if (!res.ok) {
                let msg = `Erreur ${res.status}`
                try {
                    const err = await res.json()
                    msg = err.message || err.errorCode || msg
                } catch { /* ignore */ }
                throw new Error(msg)
            }
            const json = await res.json()
            const storedFile = json?.data ?? json
            const fileId = storedFile?.id as string | undefined
            const logoUri = fileId
                ? toBackendFileUri(fileId) ?? `/api/files/${fileId}`
                : toBackendFileUri(storedFile?.publicUrl) ?? storedFile?.publicUrl
            setProfileDraft(prev => ({
                ...prev,
                logoId: fileId ?? extractStoredFileId(logoUri),
                logoUri,
                logoUrl: logoUri,
            }))
            toast.success('Photo téléversée — enregistrez pour appliquer')
        } catch (err: any) {
            toast.error(err?.message || "Erreur lors de l'upload de la photo")
        } finally {
            setIsUploadingLogo(false)
            if (logoInputRef.current) logoInputRef.current.value = ''
        }
    }, [token])

    // ── Password change ────────────────────────────────────────────────────
    const [currentPwd,    setCurrentPwd]    = useState('')
    const [newPwd,        setNewPwd]        = useState('')
    const [confirmPwd,    setConfirmPwd]    = useState('')
    const [pwdError,      setPwdError]      = useState<string | null>(null)
    const [pwdSuccess,    setPwdSuccess]    = useState(false)
    const [isChangingPwd, setIsChangingPwd] = useState(false)

    // ── Logout ─────────────────────────────────────────────────────────────
    const handleLogout = useCallback(async () => {
        const tok = localStorage.getItem('portalToken')
        await AuthService.logout(tok ?? undefined)
        clearPortalSession()
        router.replace('/portal/login')
    }, [router])

    // ── Load data ──────────────────────────────────────────────────────────
    const loadData = useCallback(async (tok: string) => {
        setIsLoading(true)
        setError(null)
        try {
            const [dash, prof, banks, docs, acts] = await Promise.all([
                PortalService.getDashboard(tok).catch(() => null),
                PortalService.getProfile(tok),
                PortalService.getBankAccounts(tok).catch(() => [] as PortalBankAccount[]),
                PortalService.getDocuments(tok).catch(() => [] as PortalDocument[]),
                PortalService.getActivities(tok).catch(() => [] as PortalActivity[]),
            ])
            if (dash) setDashboard(dash)
            setProfile(prof)
            setTierId(prof.id || localStorage.getItem('portalTierId') || '')
            setBankAccounts(Array.isArray(banks) ? banks : (banks as any)?.content ?? [])
            setDocuments(Array.isArray(docs) ? docs : (docs as any)?.content ?? [])
            setActivities(Array.isArray(acts) ? acts : (acts as any)?.content ?? [])
            // org info — best-effort
            if (dash?.organizationName || dash?.organizationLogoUrl) {
                setOrgInfo({ name: dash.organizationName, logoUrl: dash.organizationLogoUrl })
            } else {
                PortalService.getOrgInfo(tok)
                    .then(o => setOrgInfo(o))
                    .catch(() => {})
            }
        } catch (err: any) {
            if (err?.message?.includes('401') || err?.message?.includes('403')) {
                handleLogout()
            } else {
                setError(err?.message || 'Erreur de chargement des données.')
            }
        } finally {
            setIsLoading(false)
        }
    }, [handleLogout])

    useEffect(() => {
        const session = getPortalSession()
        if (!session) { router.replace('/portal/login'); return }
        setToken(session.token)
        setTierId(session.tierId)
        setTierName(session.name || localStorage.getItem('portalName') || '')
        loadData(session.token)
    }, []) // eslint-disable-line react-hooks/exhaustive-deps

    // ── Change password ────────────────────────────────────────────────────
    const handleChangePassword = async (e: React.FormEvent) => {
        e.preventDefault()
        setPwdError(null)
        if (newPwd !== confirmPwd) { setPwdError('Les mots de passe ne correspondent pas.'); return }
        if (newPwd.length < 6) { setPwdError('Minimum 6 caractères.'); return }
        if (!token) return
        setIsChangingPwd(true)
        try {
            await PortalService.changePassword(token, currentPwd, newPwd)
            setPwdSuccess(true)
            setCurrentPwd(''); setNewPwd(''); setConfirmPwd('')
            setTimeout(() => setPwdSuccess(false), 4000)
        } catch (err: any) {
            setPwdError(err?.message || 'Erreur lors du changement de mot de passe.')
        } finally {
            setIsChangingPwd(false)
        }
    }

    // ── Nav helper ─────────────────────────────────────────────────────────
    const navigate = (tab: Tab) => { setActiveTab(tab); setSidebarOpen(false) }

    // ── Context ────────────────────────────────────────────────────────────
    const ctx: PortalContext = { dashboard, profile, bankAccounts, documents, activities, token: token ?? '' }
    const portalSession = token && tierId ? getPortalSession() : null
    const operationsTierType = tierType === 'fournisseur' ? 'fournisseur' as const : tierType === 'prospect' ? 'prospect' as const : 'client' as const
    const pct = dashboard?.profileCompletenessPercent ?? 0
    const displayName = profile?.name || tierName || 'Mon espace'

    // ── Loading ────────────────────────────────────────────────────────────
    if (isLoading) {
        return (
            <div className="min-h-screen bg-[#f1f3f4] flex items-center justify-center" style={{ fontFamily: "'Roboto', sans-serif" }}>
                <div className="text-center">
                    <div className="w-12 h-12 rounded-full border-4 border-blue-200 border-t-blue-600 animate-spin mx-auto mb-4" />
                    <p className="text-sm text-gray-400 font-medium">Chargement de votre espace…</p>
                </div>
            </div>
        )
    }

    // ─── Layout ────────────────────────────────────────────────────────────
    const sidebarContent = (
        <div className="flex flex-col h-full">

            {/* ── Org header ─────────────────────────────────────────── */}
            <div className="px-4 py-4 border-b border-gray-100 flex items-center gap-2.5">
                <OrgLogo
                    src={orgInfo?.logoUrl}
                    name={orgInfo?.name || 'KSM Pro'}
                    portalToken={token ?? ''}
                />
                <div className="min-w-0">
                    <p className="text-sm font-semibold text-gray-900 truncate leading-tight">
                        {orgInfo?.name || 'KSM Pro'}
                    </p>
                    <p className="text-[10px] text-gray-400 leading-tight">Espace tiers</p>
                </div>
            </div>

            {/* ── Tier identity ──────────────────────────────────────── */}
            <div className="px-4 py-5 border-b border-gray-100 flex flex-col items-center text-center gap-3">
                {/* Photo */}
                <div className="relative">
                    <PortalAvatar
                        src={profile?.logoUrl}
                        name={displayName}
                        size={72}
                        portalToken={token ?? ''}
                        className="ring-2 ring-white shadow-lg"
                    />
                    {profile?.active !== undefined && (
                        <span className={`absolute bottom-0.5 right-0.5 w-3.5 h-3.5 rounded-full border-2 border-white ${profile.active ? 'bg-green-500' : 'bg-gray-400'}`} />
                    )}
                </div>

                {/* Name */}
                <div>
                    <p className="text-sm font-semibold text-gray-900 leading-tight line-clamp-2">{displayName}</p>
                    {profile?.email && (
                        <p className="text-[11px] text-gray-400 mt-0.5 truncate max-w-[180px]">{profile.email}</p>
                    )}
                </div>

                {/* Type badge */}
                <span className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${cfg.badge}`}>
                    {cfg.label}
                </span>

                {/* Code */}
                {profile?.code && (
                    <span className="text-[10px] font-mono text-gray-400 bg-gray-50 px-2 py-0.5 rounded">
                        {profile.code}
                    </span>
                )}

                {/* Profile completeness mini-bar */}
                {pct > 0 && (
                    <div className="w-full">
                        <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] text-gray-400">Profil complété</span>
                            <span className={`text-[10px] font-semibold ${pct >= 80 ? 'text-green-600' : pct >= 50 ? 'text-orange-500' : 'text-red-500'}`}>{pct}%</span>
                        </div>
                        <div className="w-full h-1.5 rounded-full bg-gray-100 overflow-hidden">
                            <div
                                className={`h-full rounded-full ${pct >= 80 ? 'bg-green-500' : pct >= 50 ? 'bg-orange-400' : 'bg-red-400'}`}
                                style={{ width: `${pct}%` }}
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* ── Navigation ─────────────────────────────────────────── */}
            <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
                {navTabs.map((key) => {
                    const Icon = TAB_ICONS[key]
                    const label = PORTAL_TAB_LABELS[key]
                    const active = activeTab === key
                    return (
                        <button
                            key={key}
                            onClick={() => navigate(key)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium transition-all duration-150 ${
                                active
                                    ? cfg.navActive
                                    : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
                            }`}
                        >
                            <Icon className="h-4 w-4 shrink-0" />
                            <span className="flex-1 text-left">{label}</span>
                            {active && <ChevronRight className="h-3.5 w-3.5 opacity-40" />}
                        </button>
                    )
                })}
            </nav>

            {/* ── Logout ─────────────────────────────────────────────── */}
            <div className="px-2 py-3 border-t border-gray-100">
                <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-2xl text-sm font-medium text-gray-500 hover:bg-red-50 hover:text-red-600 transition-colors"
                >
                    <LogOut className="h-4 w-4 shrink-0" />
                    Déconnexion
                </button>
            </div>
        </div>
    )

    return (
        <div className="min-h-screen flex bg-[#f1f3f4]" style={{ fontFamily: "'Roboto', sans-serif" }}>

            {/* ── SIDEBAR desktop ──────────────────────────────────────── */}
            <aside className="hidden md:flex w-64 flex-col bg-white border-r border-gray-200 fixed inset-y-0 left-0 z-30">
                {sidebarContent}
            </aside>

            {/* ── SIDEBAR mobile overlay ───────────────────────────────── */}
            {sidebarOpen && (
                <>
                    <div
                        className="fixed inset-0 bg-black/30 z-40 md:hidden"
                        onClick={() => setSidebarOpen(false)}
                    />
                    <aside className="fixed inset-y-0 left-0 w-72 flex flex-col bg-white z-50 shadow-2xl md:hidden">
                        {sidebarContent}
                    </aside>
                </>
            )}

            {/* ── MAIN ─────────────────────────────────────────────────── */}
            <div className="flex-1 md:ml-64 flex flex-col min-h-screen">

                {/* Top bar */}
                <header className="sticky top-0 z-20 h-14 bg-white border-b border-gray-200 flex items-center px-4 md:px-6 gap-3 shadow-sm">
                    <button
                        className="md:hidden p-1.5 rounded-xl hover:bg-gray-100 text-gray-500"
                        onClick={() => setSidebarOpen(true)}
                    >
                        <Menu className="h-5 w-5" />
                    </button>

                    <div className="flex-1 min-w-0">
                        <h1 className="text-base font-semibold text-gray-800 truncate">
                            {PORTAL_TAB_LABELS[activeTab]}
                        </h1>
                        {dashboard?.memberSince && (
                            <p className="text-[11px] text-gray-400 leading-none mt-0.5 hidden sm:block">
                                Membre depuis {fmtDate(dashboard.memberSince)}
                            </p>
                        )}
                    </div>

                    <button
                        onClick={() => token && loadData(token)}
                        className="p-2 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
                        title="Actualiser"
                    >
                        <RefreshCw className="h-4 w-4" />
                    </button>

                    {/* Tier avatar in top bar (mobile) */}
                    <div className="md:hidden">
                        <PortalAvatar
                            src={profile?.logoUrl}
                            name={displayName}
                            size={32}
                            portalToken={token ?? ''}
                            className="ring-1 ring-gray-200"
                        />
                    </div>
                </header>

                {/* Content */}
                <main className="flex-1 px-4 md:px-8 py-6 space-y-6 max-w-6xl w-full mx-auto">

                    {/* Error banner */}
                    {error && (
                        <div className="flex items-center gap-3 rounded-2xl bg-red-50 border border-red-200 px-4 py-3">
                            <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                            <p className="text-sm text-red-700 flex-1">{error}</p>
                            <button onClick={() => setError(null)} className="text-red-400 hover:text-red-600">
                                <X className="h-4 w-4" />
                            </button>
                        </div>
                    )}

                    {/* ── DASHBOARD ───────────────────────────────────────── */}
                    {activeTab === 'dashboard' && (
                        <div className="space-y-6">

                            {/* KPI strip */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
                                <StatCard
                                    label="Documents"
                                    value={dashboard?.documentCount ?? documents.length}
                                    icon={<FolderOpen className="h-5 w-5" />}
                                />
                                <StatCard
                                    label="Actions en attente"
                                    value={dashboard?.pendingCrmActionsCount ?? activities.filter(a => a.status === 'PENDING').length}
                                    icon={<Clock className="h-5 w-5" />}
                                />
                                <StatCard
                                    label="Comptes bancaires"
                                    value={dashboard?.bankAccountCount ?? bankAccounts.length}
                                    icon={<CreditCard className="h-5 w-5" />}
                                />
                                {dashboard?.lastUpdated && (
                                    <StatCard
                                        label="Dernière mise à jour"
                                        value={fmtDate(dashboard.lastUpdated)}
                                        icon={<RefreshCw className="h-5 w-5" />}
                                    />
                                )}
                            </div>

                            {/* Type-specific extras */}
                            {renderDashboardExtras?.(ctx)}

                            {/* Profile completeness card */}
                            {pct !== undefined && (
                                <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm p-6">
                                    <div className="flex items-center justify-between mb-4">
                                        <div>
                                            <p className="font-semibold text-gray-900 text-sm">Complétude du profil</p>
                                            <p className="text-xs text-gray-400 mt-0.5">Complétez votre profil pour améliorer votre visibilité</p>
                                        </div>
                                        <span className={`text-3xl font-bold ${pct >= 80 ? 'text-green-600' : pct >= 50 ? 'text-orange-500' : 'text-red-500'}`}>
                                            {pct}%
                                        </span>
                                    </div>
                                    <div className="w-full h-2 rounded-full bg-gray-100 overflow-hidden mb-4">
                                        <div
                                            className={`h-full rounded-full transition-all duration-700 ${pct >= 80 ? 'bg-green-500' : pct >= 50 ? 'bg-orange-400' : 'bg-red-400'}`}
                                            style={{ width: `${pct}%` }}
                                        />
                                    </div>
                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            { flag: dashboard?.hasEmail,             label: 'Email' },
                                            { flag: dashboard?.hasPhoneNumber,       label: 'Téléphone' },
                                            { flag: dashboard?.hasAddress,           label: 'Adresse' },
                                            { flag: dashboard?.hasBankAccount,       label: 'Compte bancaire' },
                                            { flag: dashboard?.hasAccountingAccount, label: 'Compte comptable' },
                                            { flag: dashboard?.hasLogoUrl,           label: 'Logo / Photo' },
                                        ].filter(i => i.flag !== undefined).map(({ flag, label }) => (
                                            <span key={label} className={`text-[10px] font-medium px-2.5 py-1 rounded-full ${flag ? cfg.completenessOk : 'bg-gray-100 text-gray-400'}`}>
                                                {flag ? '✓' : '○'} {label}
                                            </span>
                                        ))}
                                    </div>
                                    {pct < 100 && (
                                        <button onClick={() => navigate('profile')} className={`mt-3 text-xs font-medium ${cfg.accent} hover:underline`}>
                                            Compléter mon profil →
                                        </button>
                                    )}
                                </div>
                            )}

                            {/* Recent activities */}
                            {activities.length > 0 && (
                                <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm overflow-hidden">
                                    <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
                                        <p className="font-semibold text-gray-900 text-sm">Activités récentes</p>
                                        <button onClick={() => navigate('activities')} className={`text-xs ${cfg.accent} hover:underline`}>
                                            Voir tout →
                                        </button>
                                    </div>
                                    {activities.slice(0, 3).map(act => {
                                        const s = act.status ? ACTIVITY_STATUS[act.status] : null
                                        return (
                                            <div key={act.id} className="flex items-start gap-3 px-5 py-3.5 border-b border-gray-50 last:border-0">
                                                <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${act.status === 'DONE' ? 'bg-green-100' : act.status === 'CANCELLED' ? 'bg-red-100' : 'bg-orange-100'}`}>
                                                    {act.status === 'DONE'
                                                        ? <CheckCircle2 className="h-3.5 w-3.5 text-green-600" />
                                                        : act.status === 'CANCELLED'
                                                        ? <X className="h-3.5 w-3.5 text-red-500" />
                                                        : <Clock className="h-3.5 w-3.5 text-orange-500" />
                                                    }
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-gray-900 truncate">{act.title}</p>
                                                    <p className="text-xs text-gray-400 mt-0.5">{fmtDate(act.scheduledDate || act.createdAt)}</p>
                                                </div>
                                                {s && <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full shrink-0 ${s.cls}`}>{s.label}</span>}
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {/* ── FACTURES ──────────────────────────────────────────── */}
                    {activeTab === 'factures' && tierId && portalSession && (
                        <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                                    <Receipt className={`h-4 w-4 ${cfg.iconText}`} /> Mes factures
                                </h2>
                            </div>
                            <div className="p-2">
                                <InvoicesTab tierId={tierId} tierType={operationsTierType} authMode="portal" />
                            </div>
                        </div>
                    )}

                    {/* ── PAIEMENTS ─────────────────────────────────────────── */}
                    {activeTab === 'paiements' && tierId && portalSession && (
                        <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                                    <Banknote className={`h-4 w-4 ${cfg.iconText}`} /> Mes paiements
                                </h2>
                            </div>
                            <div className="p-2">
                                <PaymentsTab tierId={tierId} tierType={operationsTierType} authMode="portal" />
                            </div>
                        </div>
                    )}

                    {/* ── DEVIS ─────────────────────────────────────────────── */}
                    {activeTab === 'devis' && portalSession && (
                        <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                                    <FileSpreadsheet className={`h-4 w-4 ${cfg.iconText}`} /> Mes devis
                                </h2>
                            </div>
                            <div className="p-2">
                                <PortalCommercialDocumentsTab
                                    session={portalSession}
                                    kind="devis"
                                    tierType={operationsTierType}
                                />
                            </div>
                        </div>
                    )}

                    {/* ── BONS DE LIVRAISON ─────────────────────────────────── */}
                    {activeTab === 'bons_livraison' && portalSession && (
                        <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-gray-900 text-sm flex items-center gap-2">
                                    <Truck className={`h-4 w-4 ${cfg.iconText}`} /> Mes bons de livraison
                                </h2>
                            </div>
                            <div className="p-2">
                                <PortalCommercialDocumentsTab
                                    session={portalSession}
                                    kind="bons_livraison"
                                    tierType={operationsTierType}
                                />
                            </div>
                        </div>
                    )}

                    {/* ── PROFILE ─────────────────────────────────────────── */}
                    {activeTab === 'profile' && profile && (
                        <div className="space-y-5">
                            <div className="rounded-xl bg-[#e8f0fe] border border-[#d2e3fc] px-4 py-3 text-sm text-[#174ea6]">
                                Vous pouvez mettre à jour vos coordonnées et votre photo. Les informations administratives restent gérées par votre partenaire.
                            </div>
                            <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm overflow-hidden">
                                {/* Cover = logo organisation (style Facebook) */}
                                <OrgCover
                                    src={orgInfo?.logoUrl || dashboard?.organizationLogoUrl}
                                    name={orgInfo?.name || dashboard?.organizationName || 'Organisation'}
                                    portalToken={token ?? ''}
                                    fallbackClassName={`bg-gradient-to-r ${cfg.avatarFrom} ${cfg.avatarTo}`}
                                />
                                <div className="px-5 sm:px-6 pb-6">
                                    {/* Avatar rond chevauchant la couverture */}
                                    <div className="flex flex-col sm:flex-row sm:items-end gap-3 sm:gap-5 -mt-14 mb-5">
                                        <div className="relative self-start">
                                            <PortalAvatar
                                                src={profileDraft.logoUri || profile.logoUrl}
                                                name={displayName}
                                                size={112}
                                                portalToken={token ?? ''}
                                                className="ring-4 ring-white shadow-xl bg-white"
                                            />
                                            <button
                                                type="button"
                                                disabled={isUploadingLogo}
                                                onClick={() => logoInputRef.current?.click()}
                                                className="absolute bottom-1 right-1 h-9 w-9 rounded-full bg-white border border-gray-200 shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors disabled:opacity-60"
                                                title="Changer la photo"
                                            >
                                                {isUploadingLogo
                                                    ? <Loader2 className="h-4 w-4 animate-spin text-gray-500" />
                                                    : <Camera className="h-4 w-4 text-gray-700" />}
                                            </button>
                                            <input
                                                ref={logoInputRef}
                                                type="file"
                                                accept="image/jpeg,image/png,image/webp"
                                                className="hidden"
                                                onChange={(e) => {
                                                    const file = e.target.files?.[0]
                                                    if (file) void handlePortalLogoUpload(file)
                                                }}
                                            />
                                        </div>
                                        <div className="flex-1 min-w-0 pb-1 sm:pt-12">
                                            <div className="flex flex-wrap items-center gap-2">
                                                <h2 className="text-xl font-bold text-gray-900 truncate">{displayName}</h2>
                                                <Badge className={`${cfg.badge} border text-[10px]`}>{cfg.label}</Badge>
                                                {profile.active !== undefined && (
                                                    <Badge className={profile.active
                                                        ? 'bg-green-100 text-green-700 border-0 text-[10px]'
                                                        : 'bg-gray-100 text-gray-500 border-0 text-[10px]'}>
                                                        {profile.active ? 'Actif' : 'Inactif'}
                                                    </Badge>
                                                )}
                                            </div>
                                            {(orgInfo?.name || dashboard?.organizationName) && (
                                                <p className="text-sm text-gray-500 mt-0.5 truncate">
                                                    {orgInfo?.name || dashboard?.organizationName}
                                                </p>
                                            )}
                                            {profile.email && (
                                                <p className="text-xs text-gray-400 mt-0.5 truncate">{profile.email}</p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div>
                                            <Label className="text-xs text-gray-400 mb-1 block font-medium">Nom / Raison sociale</Label>
                                            <p className="text-sm text-gray-800">{profile.name || <span className="text-gray-300 text-xs">—</span>}</p>
                                        </div>
                                        <div>
                                            <Label className="text-xs text-gray-400 mb-1 block font-medium">Abréviation</Label>
                                            <p className="text-sm text-gray-800">{profile.shortName || <span className="text-gray-300 text-xs">—</span>}</p>
                                        </div>
                                        <div>
                                            <Label className="text-xs text-gray-400 mb-1 block font-medium">Email</Label>
                                            <p className="text-sm text-gray-800">{profile.email || <span className="text-gray-300 text-xs">—</span>}</p>
                                        </div>
                                        {([
                                            { key: 'phoneNumber', label: 'Téléphone' },
                                            { key: 'website', label: 'Site web' },
                                            { key: 'address', label: 'Adresse' },
                                            { key: 'addressComplement', label: "Complément d'adresse" },
                                            { key: 'postalCode', label: 'Code postal' },
                                            { key: 'city', label: 'Ville' },
                                            { key: 'country', label: 'Pays' },
                                        ] as { key: keyof PortalProfile; label: string }[]).map(({ key, label }) => (
                                            <div key={String(key)}>
                                                <Label className="text-xs text-gray-400 mb-1 block font-medium">{label}</Label>
                                                <Input
                                                    className="h-9 text-sm"
                                                    value={(profileDraft[key] as string) ?? ''}
                                                    onChange={(e) => setProfileDraft(prev => ({ ...prev, [key]: e.target.value }))}
                                                />
                                            </div>
                                        ))}
                                        <div className="sm:col-span-2">
                                            <Label className="text-xs text-gray-400 mb-1 block font-medium">Notes</Label>
                                            <textarea
                                                className="w-full min-h-[88px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm"
                                                value={profileDraft.notes ?? ''}
                                                onChange={(e) => setProfileDraft(prev => ({ ...prev, notes: e.target.value }))}
                                            />
                                        </div>
                                    </div>
                                    <div className="mt-5 flex justify-end">
                                        <Button
                                            type="button"
                                            className={`${cfg.btn} text-white`}
                                            disabled={isSavingProfile}
                                            onClick={() => void handleSaveProfile()}
                                        >
                                            {isSavingProfile
                                                ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" /> Enregistrement…</>
                                                : <><Save className="h-4 w-4 mr-2" /> Enregistrer le profil</>}
                                        </Button>
                                    </div>
                                </div>
                            </div>

                            {/* Admin / read-only info */}
                            <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm p-6">
                                <h3 className="font-semibold text-gray-900 text-sm mb-4">Informations administratives</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8">
                                    <InfoRow label="Code" value={profile.code ? <span className="font-mono font-semibold">{profile.code}</span> : undefined} />
                                    <InfoRow label="NUI" value={profile.nui} />
                                    <InfoRow label="N° contribuable" value={profile.taxNumber} />
                                    <InfoRow label="Registre de commerce" value={profile.tradeRegistryNumber} />
                                    <InfoRow label="N° TVA" value={profile.vatNumber} />
                                    <InfoRow label="Secteur d'activité" value={profile.businessSector} />
                                    <InfoRow label="Taille entreprise" value={profile.companySize} />
                                    <InfoRow label="Forme juridique" value={profile.formeJuridique} />
                                    <InfoRow label="Compte comptable" value={profile.accountingAccount} />
                                    <InfoRow label="Membre depuis" value={fmtDate(profile.createdAt)} />
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── BANK ACCOUNTS ───────────────────────────────────── */}
                    {activeTab === 'banks' && (
                        <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-gray-900 text-sm">Comptes bancaires ({bankAccounts.length})</h2>
                            </div>
                            {bankAccounts.length === 0 ? (
                                <div className="text-center py-16">
                                    <CreditCard className="h-12 w-12 text-gray-200 mx-auto mb-3" />
                                    <p className="text-sm text-gray-400">Aucun compte bancaire enregistré</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-gray-50">
                                    {bankAccounts.map(acc => (
                                        <div key={acc.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                                            <div className={`w-10 h-10 rounded-xl ${cfg.iconBg} flex items-center justify-center shrink-0`}>
                                                <CreditCard className={`h-5 w-5 ${cfg.iconText}`} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <p className="font-semibold text-gray-900 text-sm">{acc.bankName || acc.label || 'Banque'}</p>
                                                    {acc.primary && <Badge className="bg-green-100 text-green-700 text-[10px] border-0">Principal</Badge>}
                                                    {acc.currency && <span className="text-[10px] text-gray-400 font-mono">{acc.currency}</span>}
                                                </div>
                                                {acc.label && acc.bankName && <p className="text-xs text-gray-400 mt-0.5">{acc.label}</p>}
                                                {acc.iban && <p className="text-xs font-mono text-gray-400 mt-0.5">IBAN: {acc.iban}</p>}
                                                {(acc.swiftBic || acc.bic) && <p className="text-xs font-mono text-gray-400">BIC: {acc.swiftBic || acc.bic}</p>}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* ── DOCUMENTS ───────────────────────────────────────── */}
                    {activeTab === 'documents' && (
                        <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-gray-900 text-sm">Documents ({documents.length})</h2>
                            </div>
                            {documents.length === 0 ? (
                                <div className="text-center py-16">
                                    <FolderOpen className="h-12 w-12 text-gray-200 mx-auto mb-3" />
                                    <p className="text-sm text-gray-400">Aucun document disponible</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-gray-50">
                                    {documents.map(doc => {
                                        const name = doc.label || doc.file?.fileName || doc.fileName || 'Document'
                                        const url  = doc.file?.publicUrl || doc.publicUrl || (doc.storedFileId ? `/api/files/${doc.storedFileId}` : undefined)
                                        const size = doc.file?.size || doc.fileSize
                                        const status = doc.verificationStatus || doc.file?.analysisStatus
                                        const statusCls = status === 'ACCEPTED'
                                            ? 'bg-green-100 text-green-700'
                                            : status === 'REJECTED'
                                              ? 'bg-red-100 text-red-700'
                                              : status === 'PENDING'
                                                ? 'bg-amber-100 text-amber-700'
                                                : ''
                                        return (
                                            <div key={doc.id} className="flex items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                                                <div className={`w-10 h-10 rounded-xl ${cfg.iconBg} flex items-center justify-center shrink-0`}>
                                                    <FileText className={`h-5 w-5 ${cfg.iconText}`} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-sm font-medium text-gray-900 truncate">{name}</p>
                                                    <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-2 flex-wrap">
                                                        {doc.documentType && <span className="font-medium text-gray-500">{DOC_TYPE_LABELS[doc.documentType] || doc.documentType}</span>}
                                                        {status && <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${statusCls}`}>{status === 'PENDING' ? 'En vérification' : status === 'ACCEPTED' ? 'Accepté' : 'Rejeté'}</span>}
                                                        {size && <span>{(size / 1024).toFixed(1)} Ko</span>}
                                                        <span>{fmtDate(doc.uploadedAt)}</span>
                                                    </p>
                                                </div>
                                                {url && (
                                                    <a href={proxyAssetUrl(url)} target="_blank" rel="noopener noreferrer"
                                                        className={`shrink-0 ${cfg.accent} hover:opacity-70 transition-opacity p-2 rounded-lg hover:bg-gray-100`} title="Télécharger">
                                                        <Download className="h-4 w-4" />
                                                    </a>
                                                )}
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {/* ── ACTIVITIES ──────────────────────────────────────── */}
                    {activeTab === 'activities' && (
                        <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm overflow-hidden">
                            <div className="px-6 py-4 border-b border-gray-100">
                                <h2 className="font-semibold text-gray-900 text-sm">Historique CRM ({activities.length})</h2>
                            </div>
                            {activities.length === 0 ? (
                                <div className="text-center py-16">
                                    <Activity className="h-12 w-12 text-gray-200 mx-auto mb-3" />
                                    <p className="text-sm text-gray-400">Aucune activité enregistrée</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-gray-50">
                                    {activities.map(act => {
                                        const s = act.status ? ACTIVITY_STATUS[act.status] : null
                                        return (
                                            <div key={act.id} className="flex items-start gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                                                <div className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${act.status === 'DONE' ? 'bg-green-100' : act.status === 'CANCELLED' ? 'bg-red-100' : 'bg-orange-100'}`}>
                                                    {act.status === 'DONE'
                                                        ? <CheckCircle2 className="h-4 w-4 text-green-600" />
                                                        : act.status === 'CANCELLED'
                                                        ? <X className="h-4 w-4 text-red-500" />
                                                        : <Clock className="h-4 w-4 text-orange-500" />
                                                    }
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        <p className="text-sm font-semibold text-gray-900">{act.title}</p>
                                                        {s && <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${s.cls}`}>{s.label}</span>}
                                                    </div>
                                                    <p className="text-xs text-gray-400 mt-0.5">
                                                        <span className="font-medium">{act.type}</span>
                                                        {' · '}{fmtDate(act.scheduledDate || act.createdAt)}
                                                    </p>
                                                    {act.content && <p className="text-xs text-gray-500 mt-1 line-clamp-2">{act.content}</p>}
                                                    {act.completedAt && (
                                                        <p className="text-[10px] text-green-600 mt-1 font-medium">
                                                            Terminé le {fmtDate(act.completedAt)}
                                                        </p>
                                                    )}
                                                </div>
                                            </div>
                                        )
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {/* ── SECURITY ────────────────────────────────────────── */}
                    {activeTab === 'security' && (
                        <div className="max-w-md">
                            <div className="bg-white rounded-xl border border-[#dadce0] shadow-sm p-6">
                                <div className="flex items-center gap-3 mb-6">
                                    <div className={`w-10 h-10 rounded-xl ${cfg.iconBg} flex items-center justify-center`}>
                                        <Lock className={`h-5 w-5 ${cfg.iconText}`} />
                                    </div>
                                    <div>
                                        <h2 className="font-semibold text-gray-900 text-sm">Changer le mot de passe</h2>
                                        <p className="text-xs text-gray-400">Minimum 6 caractères</p>
                                    </div>
                                </div>
                                <form onSubmit={handleChangePassword} className="space-y-4">
                                    <div>
                                        <Label className="text-xs text-gray-500 font-medium">Mot de passe actuel</Label>
                                        <Input type="password" className="mt-1.5 h-10" value={currentPwd}
                                            onChange={e => setCurrentPwd(e.target.value)} required autoComplete="current-password" />
                                    </div>
                                    <div>
                                        <Label className="text-xs text-gray-500 font-medium">Nouveau mot de passe</Label>
                                        <Input type="password" className="mt-1.5 h-10" value={newPwd}
                                            onChange={e => setNewPwd(e.target.value)} required minLength={6} autoComplete="new-password" />
                                    </div>
                                    <div>
                                        <Label className="text-xs text-gray-500 font-medium">Confirmer le nouveau mot de passe</Label>
                                        <Input type="password" className="mt-1.5 h-10" value={confirmPwd}
                                            onChange={e => setConfirmPwd(e.target.value)} required autoComplete="new-password" />
                                    </div>
                                    {pwdError && (
                                        <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3 py-2.5">
                                            <AlertCircle className="h-4 w-4 text-red-500 shrink-0" />
                                            <p className="text-xs text-red-700">{pwdError}</p>
                                        </div>
                                    )}
                                    {pwdSuccess && (
                                        <div className="flex items-center gap-2 rounded-xl bg-green-50 border border-green-200 px-3 py-2.5">
                                            <CheckCircle2 className="h-4 w-4 text-green-600 shrink-0" />
                                            <p className="text-xs text-green-700">Mot de passe mis à jour avec succès.</p>
                                        </div>
                                    )}
                                    <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white h-10 font-medium" disabled={isChangingPwd}>
                                        {isChangingPwd
                                            ? <><Loader2 className="h-4 w-4 mr-2 animate-spin" />Mise à jour…</>
                                            : <><Lock className="h-4 w-4 mr-2" />Mettre à jour le mot de passe</>
                                        }
                                    </Button>
                                </form>
                            </div>
                        </div>
                    )}

                </main>
            </div>
        </div>
    )
}
