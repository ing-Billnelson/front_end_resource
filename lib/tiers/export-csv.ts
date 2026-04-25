import type { Tier, TiersClient, TiersFournisseur, TiersCommercial, TiersProspect } from "@/types/tiers"

function escapeCsv(v: unknown): string {
    if (v == null) return ""
    const s = String(v)
    if (s.includes(",") || s.includes('"') || s.includes("\n")) {
        return `"${s.replace(/"/g, '""')}"`
    }
    return s
}

function row(cells: unknown[]): string {
    return cells.map(escapeCsv).join(",")
}

function download(filename: string, csv: string) {
    const bom = "﻿"
    const blob = new Blob([bom + csv], { type: "text/csv;charset=utf-8;" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = filename
    a.click()
    URL.revokeObjectURL(url)
}

const BASE_HEADERS = [
    "ID", "Code", "Nom", "Email", "Téléphone", "Ville", "Pays",
    "Secteur", "Taille", "Registre Commerce", "N° Fiscal", "Actif", "Créé le",
]

function baseRow(t: Tier) {
    return [
        t.id, t.code, t.name, t.email, t.phoneNumber, t.city,
        (t as any).pays || (t as any).country,
        t.businessSector, t.companySize,
        t.tradeRegistryNumber, t.taxNumber,
        t.active ? "Oui" : "Non",
        t.createdAt ? new Date(t.createdAt).toLocaleDateString("fr-FR") : "",
    ]
}

export function exportClientsCsv(clients: TiersClient[]) {
    const headers = [...BASE_HEADERS, "Segment", "Canal Acquisition", "Plafond Crédit", "TVA", "Catégories Vente"]
    const lines = [
        row(headers),
        ...clients.map(c => row([
            ...baseRow(c),
            c.segment, c.acquisitionChannel,
            c.creditLimit ?? "",
            c.vatSubject ? "Oui" : "Non",
            (c.categoriesVente ?? []).join("|"),
        ])),
    ]
    download(`clients_${new Date().toISOString().slice(0, 10)}.csv`, lines.join("\n"))
}

export function exportFournisseursCsv(fournisseurs: TiersFournisseur[]) {
    const headers = [...BASE_HEADERS, "Mode Paiement", "Délai Livraison", "Type Produit", "Certification"]
    const lines = [
        row(headers),
        ...fournisseurs.map(f => row([
            ...baseRow(f),
            f.paymentMode, f.deliveryLeadTime, f.mainProductType, f.certification,
        ])),
    ]
    download(`fournisseurs_${new Date().toISOString().slice(0, 10)}.csv`, lines.join("\n"))
}

export function exportCommerciauxCsv(commerciaux: TiersCommercial[]) {
    const headers = [...BASE_HEADERS, "Type Agent", "Matricule", "Commission (%)", "Zones", "Spécialisations"]
    const lines = [
        row(headers),
        ...commerciaux.map(c => row([
            ...baseRow(c),
            c.agentType, c.matricule, c.commission ?? "",
            c.coveredZones, c.specializations,
        ])),
    ]
    download(`commerciaux_${new Date().toISOString().slice(0, 10)}.csv`, lines.join("\n"))
}

export function exportProspectsCsv(prospects: TiersProspect[]) {
    const headers = [...BASE_HEADERS, "Source", "Potentiel", "Probabilité (%)", "Date Conversion Prévue"]
    const lines = [
        row(headers),
        ...prospects.map(p => row([
            ...baseRow(p),
            p.source, p.potential, p.probability ?? "",
            p.conversionDate ? new Date(p.conversionDate as any).toLocaleDateString("fr-FR") : "",
        ])),
    ]
    download(`prospects_${new Date().toISOString().slice(0, 10)}.csv`, lines.join("\n"))
}
