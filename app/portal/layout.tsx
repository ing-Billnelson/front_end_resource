import type { Metadata } from "next"

export const metadata: Metadata = {
    title: "Espace Tiers | RT-ComOps",
    description: "Portail libre-service clients, fournisseurs, commerciaux et prospects",
}

export default function PortalRootLayout({ children }: { children: React.ReactNode }) {
    return children
}
