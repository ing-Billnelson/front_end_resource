import type { Metadata } from "next";
import {
    Users2, ShoppingCart, Warehouse, Calculator, Landmark,
    CreditCard, UserCheck, Cpu, FolderOpen, CheckCircle, ArrowRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { TiersOdooComparison } from "@/components/landing/tiers-odoo-comparison";

export const metadata: Metadata = {
    title: "Fonctionnalités — KSM Opérations Commerciales",
    description: "9 modules métier intégrés : CRM, Ventes, Stock, Comptabilité OHADA, Trésorerie, Caisse, RH, Équipements, Documents.",
};

const MODULES = [
    {
        id: "crm",
        icon: Users2,
        color: "#2563EB",
        bg: "#EFF6FF",
        title: "Clients & Fournisseurs (CRM)",
        tagline: "Ne perdez plus jamais un client.",
        description:
            "Centralisez tous vos contacts — clients, fournisseurs, prospects et commerciaux — dans un seul répertoire intelligent. Suivez chaque échange, planifiez vos relances et convertissez vos prospects en clients sans ressaisie.",
        features: [
            "Fiche contact complète avec historique 360°",
            "Segmentation par catégorie, secteur, région",
            "Alertes de relance automatiques configurables",
            "Conversion prospect → client en un clic",
            "Portail de connexion client/fournisseur dédié",
            "Import/export CSV et Excel",
            "Notes, tâches et suivi des interactions",
            "Tableau de bord commercial en temps réel",
        ],
    },
    {
        id: "ventes",
        icon: ShoppingCart,
        color: "#16A34A",
        bg: "#F0FDF4",
        title: "Ventes & Commandes",
        tagline: "De la commande à l'encaissement, sans effort.",
        description:
            "Saisissez une commande, confirmez-la, et laissez KSM faire le reste : génération de la facture, mise à jour du stock, écriture comptable. Votre équipe commerciale se concentre sur la vente, pas sur la paperasse.",
        features: [
            "Devis, bons de commande, bons de livraison",
            "Factures conformes aux normes en vigueur",
            "Avoirs et retours de marchandises",
            "Suivi des paiements et relances clients",
            "Catalogue produits avec prix et remises",
            "Conditions tarifaires par client",
            "Journal des ventes en temps réel",
            "Rapports CA par produit, client, commercial",
        ],
    },
    {
        id: "stock",
        icon: Warehouse,
        color: "#D97706",
        bg: "#FFFBEB",
        title: "Stock & Inventaire",
        tagline: "Sachez exactement ce que vous avez, où, et quand.",
        description:
            "Suivez vos marchandises de la réception à la livraison, entre vos entrepôts, jusqu'à la transformation en produit fini. Inventaires guidés, alertes de rupture et traçabilité totale.",
        features: [
            "Gestion multi-entrepôts et multi-sites",
            "Mouvements d'entrée, sortie, transfert",
            "Alertes de seuil minimum automatiques",
            "Inventaires guidés et validations",
            "Traçabilité par lot et numéro de série",
            "Calcul automatique du coût moyen pondéré",
            "Valorisation du stock en temps réel",
            "Rapports de rotation et de rupture",
        ],
    },
    {
        id: "comptabilite",
        icon: Calculator,
        color: "#7C3AED",
        bg: "#F5F3FF",
        title: "Comptabilité OHADA",
        tagline: "Vos comptes à jour, sans expertise comptable particulière.",
        description:
            "Le SYSCOHADA révisé est préchargé. Chaque vente, achat et mouvement génère automatiquement l'écriture comptable. Votre bilan, résultat et balance sont disponibles à tout moment.",
        features: [
            "Plan comptable SYSCOHADA intégré nativement",
            "Écritures automatiques depuis ventes et achats",
            "Bilan, compte de résultat, balance âgée",
            "Grand livre et journaux détaillés",
            "Lettrage et rapprochement des comptes",
            "Gestion des immobilisations et amortissements",
            "TVA et déclarations fiscales simplifiées",
            "Export expert-comptable (FEC, formats standards)",
        ],
    },
    {
        id: "tresorerie",
        icon: Landmark,
        color: "#0891B2",
        bg: "#ECFEFF",
        title: "Trésorerie & Banque",
        tagline: "Votre argent sous contrôle, vos banques synchronisées.",
        description:
            "Importez vos relevés bancaires, rapprochez-les automatiquement de vos écritures et suivez votre solde réel en permanence. Plus d'attente de fin de mois pour savoir où vous en êtes.",
        features: [
            "Import de relevés bancaires (OFX, CSV)",
            "Rapprochement bancaire automatisé",
            "Solde de trésorerie instantané multi-banques",
            "Prévisions de trésorerie sur 30/60/90 jours",
            "Gestion des chèques émis et reçus",
            "Suivi des virements et mobile money",
            "Tableau de bord flux entrants/sortants",
            "Alertes de solde minimum configurable",
        ],
    },
    {
        id: "caisse",
        icon: CreditCard,
        color: "#DC2626",
        bg: "#FFF1F2",
        title: "Caisse & Point de Vente",
        tagline: "Encaissez vite. Clôturez sereinement.",
        description:
            "Ouvrez une session de caisse, encaissez vos clients, gérez vos fonds et clôturez en fin de journée avec un rapport complet. KSM comptabilise tout automatiquement.",
        features: [
            "Ouverture et clôture de caisse en un clic",
            "Encaissement espèces, chèque, mobile money",
            "Gestion des remises et promotions",
            "Impression de reçus et tickets Z",
            "Rapport de caisse journalier automatique",
            "Gestion des fonds de caisse",
            "Multi-caisses et multi-opérateurs",
            "Écritures comptables à la clôture",
        ],
    },
    {
        id: "rh",
        icon: UserCheck,
        color: "#DB2777",
        bg: "#FDF2F8",
        title: "Ressources Humaines",
        tagline: "Gérez vos équipes sans vous noyer dans les documents.",
        description:
            "De l'embauche au bulletin de salaire, en passant par les congés et les notes de frais — KSM couvre tout le cycle RH de vos employés, avec les déclarations sociales conformes.",
        features: [
            "Dossier employé complet (contrat, documents)",
            "Bulletins de salaire générés automatiquement",
            "Gestion des congés et absences en ligne",
            "Calcul des heures supplémentaires",
            "Notes de frais avec circuit d'approbation",
            "Déclarations sociales (CNPS, IRPP)",
            "Organigramme et annuaire d'équipe",
            "Rapports RH et masse salariale",
        ],
    },
    {
        id: "ressources",
        icon: Cpu,
        color: "#0D9488",
        bg: "#F0FDFA",
        title: "Matériel & Équipements",
        tagline: "Sachez où est chaque bien de l'entreprise.",
        description:
            "Suivez le cycle de vie de vos équipements, véhicules et matériels — de l'acquisition à la mise au rebut. Planifiez la maintenance et évitez les mauvaises surprises.",
        features: [
            "Registre complet des immobilisations",
            "Suivi par site, service ou employé",
            "Planification des maintenances préventives",
            "Amortissements calculés automatiquement",
            "Alertes d'entretien et d'assurance",
            "Historique des interventions",
            "Valorisation nette comptable en temps réel",
            "Cession et mise au rebut traçables",
        ],
    },
    {
        id: "documents",
        icon: FolderOpen,
        color: "#64748B",
        bg: "#F8FAFC",
        title: "Documents & Conformité",
        tagline: "Vos documents toujours disponibles, toujours conformes.",
        description:
            "Centralisez tous vos documents contractuels, administratifs et réglementaires. Définissez des politiques de validation, recevez des alertes d'expiration et assurez la traçabilité.",
        features: [
            "Archivage centralisé par catégorie et entité",
            "Alertes d'expiration contrats et licences",
            "Circuit de validation et signature",
            "Historique complet des modifications",
            "Recherche full-text dans les documents",
            "Partage sécurisé avec tiers externes",
            "Politique de rétention configurable",
            "Conformité réglementaire et audit trail",
        ],
    },
];

export default function FonctionnalitesPage() {
    return (
        <div className="bg-white">
            {/* Hero */}
            <section className="pt-20 pb-16 px-6 lg:px-8 text-center bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-3xl mx-auto">
                    <Badge className="mb-6 bg-gray-100 text-gray-700 border-none">9 modules intégrés</Badge>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                        Tout ce dont votre entreprise a besoin, dans un seul système
                    </h1>
                    <p className="text-xl text-gray-500 leading-relaxed">
                        Activez uniquement les modules dont vous avez besoin aujourd'hui. Ajoutez les autres quand vous grandissez.
                    </p>
                </div>
            </section>

            {/* Modules */}
            <section className="py-12 px-6 lg:px-8">
                <div className="max-w-7xl mx-auto space-y-24">
                    {MODULES.map((mod, i) => {
                        const Icon = mod.icon;
                        const isEven = i % 2 === 0;
                        return (
                            <div
                                key={mod.id}
                                id={mod.id}
                                className={`scroll-mt-20 grid md:grid-cols-2 gap-12 items-center ${!isEven ? "md:flex-row-reverse" : ""}`}
                            >
                                <div className={!isEven ? "md:order-2" : ""}>
                                    <div
                                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium mb-4"
                                        style={{ backgroundColor: mod.bg, color: mod.color }}
                                    >
                                        <Icon className="h-4 w-4" />
                                        {mod.title}
                                    </div>
                                    <h2 className="text-3xl font-bold text-gray-900 mb-3 leading-tight">
                                        {mod.tagline}
                                    </h2>
                                    <p className="text-gray-500 leading-relaxed mb-8 text-base">
                                        {mod.description}
                                    </p>
                                    <a
                                        href="/onboarding"
                                        className="inline-flex items-center gap-2 text-sm font-semibold text-white px-5 py-2.5 rounded-xl transition-colors"
                                        style={{ backgroundColor: mod.color }}
                                    >
                                        Activer ce module <ArrowRight className="h-4 w-4" />
                                    </a>
                                </div>
                                <div className={`${!isEven ? "md:order-1" : ""} rounded-2xl p-8`} style={{ backgroundColor: mod.bg }}>
                                    <div
                                        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                                        style={{ backgroundColor: mod.color }}
                                    >
                                        <Icon className="h-7 w-7 text-white" />
                                    </div>
                                    <h3 className="text-sm font-semibold uppercase tracking-widest mb-4" style={{ color: mod.color }}>
                                        Ce que vous pouvez faire
                                    </h3>
                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        {mod.features.map((f) => (
                                            <li key={f} className="flex items-start gap-2 text-sm text-gray-700">
                                                <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: mod.color }} />
                                                <span>{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        );
                    })}

                    {/* Comparatif Yowyo vs Odoo — focus CRM / tiers */}
                    <TiersOdooComparison id="crm-comparatif" className="!py-16 !px-0 !bg-transparent scroll-mt-20" />
                </div>
            </section>

            {/* CTA */}
            <section className="py-20 px-6 lg:px-8 bg-gray-900 text-white text-center mt-16">
                <div className="max-w-xl mx-auto">
                    <h2 className="text-3xl font-bold mb-4">Prêt à tout connecter ?</h2>
                    <p className="text-gray-400 mb-8">Démarrez avec les modules dont vous avez besoin maintenant.</p>
                    <a href="/onboarding">
                        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3 rounded-xl text-base transition-colors inline-flex items-center gap-2">
                            Essayer gratuitement <ArrowRight className="h-5 w-5" />
                        </button>
                    </a>
                </div>
            </section>
        </div>
    );
}
