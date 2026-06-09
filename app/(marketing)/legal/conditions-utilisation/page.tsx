import type { Metadata } from "next";

export const metadata: Metadata = { title: "Conditions générales d'utilisation — KSM" };

export default function CGUPage() {
    const sections = [
        {
            title: "1. Objet",
            content:
                "Les présentes Conditions Générales d'Utilisation (CGU) régissent l'accès et l'utilisation de la plateforme KSM Opérations Commerciales, accessible à l'adresse ksm-platform.com, éditée par KSM Kernel Solutions SARL.",
        },
        {
            title: "2. Accès au service",
            content:
                "L'accès à la plateforme est conditionné à la création d'un compte utilisateur et à l'acceptation des présentes CGU. L'utilisateur s'engage à fournir des informations exactes lors de son inscription et à maintenir la confidentialité de ses identifiants.",
        },
        {
            title: "3. Description du service",
            content:
                "KSM est une plateforme de gestion d'entreprise en mode SaaS (Software as a Service) comprenant des modules de CRM, de gestion des ventes, des stocks, de comptabilité, de trésorerie, de caisse, de ressources humaines et de gestion documentaire.",
        },
        {
            title: "4. Obligations de l'utilisateur",
            content:
                "L'utilisateur s'engage à utiliser la plateforme conformément à sa destination, à respecter les lois en vigueur, à ne pas tenter de contourner les mesures de sécurité, et à ne pas utiliser le service à des fins frauduleuses ou illicites.",
        },
        {
            title: "5. Données et confidentialité",
            content:
                "Les données saisies par l'utilisateur lui appartiennent. KSM s'engage à ne pas les céder à des tiers sans consentement explicite. Pour plus de détails, se référer à notre Politique de confidentialité.",
        },
        {
            title: "6. Disponibilité et maintenance",
            content:
                "KSM s'efforce de maintenir le service disponible 99,5 % du temps. Des maintenances planifiées peuvent entraîner des interruptions temporaires, annoncées avec un préavis de 48 h minimum.",
        },
        {
            title: "7. Tarification et facturation",
            content:
                "Les tarifs en vigueur sont ceux affichés sur la page Tarifs au moment de la souscription. KSM se réserve le droit de modifier ses tarifs avec un préavis de 30 jours. En cas de désaccord, l'utilisateur peut résilier son abonnement.",
        },
        {
            title: "8. Résiliation",
            content:
                "L'utilisateur peut résilier son compte à tout moment depuis les paramètres. En cas de résiliation, les données sont conservées 30 jours puis supprimées définitivement, sauf obligation légale contraire.",
        },
        {
            title: "9. Limitation de responsabilité",
            content:
                "KSM Kernel Solutions ne peut être tenu responsable des pertes de données liées à des erreurs de saisie de l'utilisateur, des dommages indirects ou manques à gagner résultant de l'utilisation du service.",
        },
        {
            title: "10. Droit applicable",
            content:
                "Les présentes CGU sont régies par le droit camerounais. Tout litige sera soumis aux tribunaux compétents de Douala, Cameroun.",
        },
    ];

    return (
        <div className="bg-white py-20 px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Conditions générales d'utilisation</h1>
                <p className="text-gray-400 text-sm mb-10">Dernière mise à jour : juin 2025</p>
                <div className="space-y-8">
                    {sections.map((s) => (
                        <div key={s.title}>
                            <h2 className="text-lg font-bold text-gray-900 mb-2">{s.title}</h2>
                            <p className="text-gray-600 text-sm leading-relaxed">{s.content}</p>
                        </div>
                    ))}
                </div>
                <div className="mt-12 p-5 bg-gray-50 rounded-2xl border border-gray-100 text-sm text-gray-500">
                    Pour toute question relative aux présentes CGU, contactez-nous à :{" "}
                    <a href="mailto:legal@ksm-platform.com" className="text-blue-600 hover:underline">
                        legal@ksm-platform.com
                    </a>
                </div>
            </div>
        </div>
    );
}
