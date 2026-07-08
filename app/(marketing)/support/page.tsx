import type { Metadata } from "next"
import { SupportSearchContent } from "./support-search"

export const metadata: Metadata = {
    title: "Support & Documentation — KSM",
    description: "Centre d'aide KSM : documentation, FAQ, tutoriels vidéo, webinaires et support technique.",
}

export default function SupportPage() {
    return (
        <div className="bg-white">
            <SupportSearchContent />
        </div>
    )
}
