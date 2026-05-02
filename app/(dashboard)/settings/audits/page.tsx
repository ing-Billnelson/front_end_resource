"use client"

import { useEffect, useState, useCallback } from "react"
import { SystemAuditsService, type AuditFilters } from "@/lib/services/SystemAuditsService"
import type { SystemAudit } from "@/lib/models/SystemAudit"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { RefreshCw, Search, Filter, X, Monitor, User, Building2 } from "lucide-react"
import { format } from "date-fns"
import { fr } from "date-fns/locale"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function AuditPage() {
    const [audits, setAudits] = useState<SystemAudit[]>([])
    const [loading, setLoading] = useState(true)
    const [scope, setScope] = useState<'org' | 'me'>('org')

    // Filters
    const [actionFilter, setActionFilter] = useState('')
    const [fromDate, setFromDate] = useState('')
    const [toDate, setToDate] = useState('')
    const [page, setPage] = useState(0)
    const pageSize = 100

    const fetchAudits = useCallback(async () => {
        setLoading(true)
        try {
            let data: SystemAudit[]
            if (scope === 'me') {
                data = await SystemAuditsService.getMyActivity(200)
            } else {
                const filters: AuditFilters = {
                    ...(actionFilter.trim() ? { action: actionFilter.trim() } : {}),
                    ...(fromDate ? { from: fromDate } : {}),
                    ...(toDate   ? { to: toDate }     : {}),
                    page,
                    size: pageSize,
                }
                data = await SystemAuditsService.getOrganizationActivity(filters)
            }
            const arr: SystemAudit[] = Array.isArray(data) ? data : (data as any)?.content ?? []
            setAudits(arr)
        } catch {
            setAudits([])
        } finally {
            setLoading(false)
        }
    }, [scope, actionFilter, fromDate, toDate, page])

    useEffect(() => { fetchAudits() }, [fetchAudits])

    const clearFilters = () => {
        setActionFilter('')
        setFromDate('')
        setToDate('')
        setPage(0)
    }

    const hasFilters = actionFilter || fromDate || toDate

    return (
        <div className="h-full flex flex-col gap-4">
            {/* Header */}
            <div className="flex-shrink-0 flex items-start justify-between gap-4 flex-wrap">
                <div>
                    <h1 className="text-xl lg:text-2xl font-bold tracking-tight">Journal d'audit</h1>
                    <p className="text-muted-foreground text-sm">
                        Traçabilité de toutes les opérations effectuées dans l'organisation.
                    </p>
                </div>
                <Button variant="outline" size="sm" onClick={fetchAudits} disabled={loading}>
                    <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                    Actualiser
                </Button>
            </div>

            {/* Scope tabs */}
            <Tabs value={scope} onValueChange={v => { setScope(v as 'org' | 'me'); setPage(0) }}>
                <TabsList>
                    <TabsTrigger value="org" className="gap-1.5">
                        <Building2 className="h-3.5 w-3.5" /> Organisation
                    </TabsTrigger>
                    <TabsTrigger value="me" className="gap-1.5">
                        <User className="h-3.5 w-3.5" /> Mon activité
                    </TabsTrigger>
                </TabsList>
            </Tabs>

            {/* Filters (org scope only) */}
            {scope === 'org' && (
                <div className="flex flex-wrap gap-2 items-center">
                    <div className="relative flex-1 min-w-48">
                        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
                        <Input
                            className="pl-8 h-8 text-sm"
                            placeholder="Filtrer par action…"
                            value={actionFilter}
                            onChange={e => { setActionFilter(e.target.value); setPage(0) }}
                        />
                    </div>
                    <div className="flex items-center gap-1.5">
                        <Filter className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                        <Input type="date" className="h-8 text-sm w-36" value={fromDate}
                            onChange={e => { setFromDate(e.target.value); setPage(0) }} />
                        <span className="text-muted-foreground text-xs">→</span>
                        <Input type="date" className="h-8 text-sm w-36" value={toDate}
                            onChange={e => { setToDate(e.target.value); setPage(0) }} />
                    </div>
                    {hasFilters && (
                        <Button variant="ghost" size="sm" className="h-8 text-xs" onClick={clearFilters}>
                            <X className="mr-1 h-3 w-3" /> Réinitialiser
                        </Button>
                    )}
                </div>
            )}

            {/* Table */}
            <Card className="flex-grow flex flex-col min-h-0">
                <CardHeader className="pb-2 flex-shrink-0">
                    <CardTitle className="text-sm flex items-center justify-between">
                        <span>
                            {loading ? 'Chargement…' : `${audits.length} entrée${audits.length !== 1 ? 's' : ''}`}
                            {hasFilters && !loading && <span className="text-muted-foreground font-normal ml-1">(filtré)</span>}
                        </span>
                        {/* Pagination */}
                        {scope === 'org' && !loading && (
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="sm" className="h-7 text-xs" disabled={page === 0}
                                    onClick={() => setPage(p => Math.max(0, p - 1))}>◀</Button>
                                <span className="text-xs text-muted-foreground">Page {page + 1}</span>
                                <Button variant="outline" size="sm" className="h-7 text-xs" disabled={audits.length < pageSize}
                                    onClick={() => setPage(p => p + 1)}>▶</Button>
                            </div>
                        )}
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow overflow-y-auto p-0">
                    {loading ? (
                        <div className="flex items-center justify-center py-16">
                            <RefreshCw className="h-5 w-5 animate-spin text-muted-foreground" />
                        </div>
                    ) : audits.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
                            <Monitor className="h-8 w-8 mb-2 opacity-30" />
                            <p className="text-sm">Aucune entrée d'audit{hasFilters ? ' pour ces critères' : ''}</p>
                        </div>
                    ) : (
                        <table className="w-full text-sm">
                            <thead className="sticky top-0 bg-white border-b border-gray-100 z-10">
                                <tr className="text-xs text-muted-foreground uppercase tracking-wider">
                                    <th className="text-left px-4 py-2.5 font-medium">Date & Heure</th>
                                    <th className="text-left px-4 py-2.5 font-medium">Utilisateur</th>
                                    <th className="text-left px-4 py-2.5 font-medium">Action</th>
                                    <th className="text-left px-4 py-2.5 font-medium hidden lg:table-cell">Remarques</th>
                                    <th className="text-left px-4 py-2.5 font-medium hidden xl:table-cell">IP</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {audits.map((a, i) => (
                                    <tr key={a.id ?? i} className="hover:bg-gray-50/60 transition-colors">
                                        <td className="px-4 py-2.5 whitespace-nowrap">
                                            {a.date ? (
                                                <div>
                                                    <p className="font-medium text-gray-800">{format(new Date(a.date), 'dd/MM/yyyy', { locale: fr })}</p>
                                                    <p className="text-[10px] text-muted-foreground">{format(new Date(a.date), 'HH:mm:ss')}</p>
                                                </div>
                                            ) : '—'}
                                        </td>
                                        <td className="px-4 py-2.5">
                                            <p className="font-medium text-gray-900 truncate max-w-[150px]">{a.user ?? '—'}</p>
                                            {a.userId && <p className="text-[10px] font-mono text-muted-foreground truncate max-w-[150px]">{a.userId}</p>}
                                        </td>
                                        <td className="px-4 py-2.5 max-w-xs">
                                            <Badge variant="outline" className="text-[10px] font-mono truncate max-w-full block w-fit">
                                                {a.action ?? '—'}
                                            </Badge>
                                        </td>
                                        <td className="px-4 py-2.5 text-muted-foreground text-xs max-w-[200px] truncate hidden lg:table-cell">
                                            {a.remarks ?? '—'}
                                        </td>
                                        <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground hidden xl:table-cell">
                                            {a.ipAddress ?? '—'}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
