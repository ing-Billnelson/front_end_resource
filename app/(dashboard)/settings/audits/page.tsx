"use client"

import { useEffect, useState } from "react"
import { SystemAuditsService } from "@/lib/services/SystemAuditsService"
import type { SystemAudit } from "@/lib/models/SystemAudit"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AuditTableClient } from "@/components/personnel/audits/audit-table-client"
import { Button } from "@/components/ui/button"
import { RefreshCw } from "lucide-react"

export default function AuditPage() {
    const [audits, setAudits] = useState<SystemAudit[]>([])
    const [loading, setLoading] = useState(true)

    const fetchAudits = async () => {
        setLoading(true)
        try {
            const data = await SystemAuditsService.getOrganizationActivity(100)
            setAudits(data)
        } catch {
            setAudits([])
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => { fetchAudits() }, [])

    return (
        <div className="h-full flex flex-col gap-4">
            <div className="flex-shrink-0 flex items-start justify-between">
                <div>
                    <h1 className="text-xl lg:text-2xl font-bold tracking-tight">Audit du système</h1>
                    <p className="text-muted-foreground text-sm">
                        Journal des actions effectuées au sein de l'organisation.
                    </p>
                </div>
                <Button variant="outline" size="sm" onClick={fetchAudits} disabled={loading}>
                    <RefreshCw className={`mr-2 h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                    Actualiser
                </Button>
            </div>
            <Card className="flex-grow flex flex-col min-h-0">
                <CardHeader>
                    <CardTitle className="text-base">
                        Piste d'audit {!loading && <span className="text-muted-foreground font-normal text-sm">({audits.length} entrées)</span>}
                    </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow overflow-y-auto">
                    {loading ? (
                        <p className="text-sm text-muted-foreground text-center py-10">Chargement...</p>
                    ) : (
                        <AuditTableClient data={audits} />
                    )}
                </CardContent>
            </Card>
        </div>
    )
}
