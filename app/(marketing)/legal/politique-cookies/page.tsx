import type { Metadata } from "next";

export const metadata: Metadata = { title: "Politique de cookies — KSM" };

const COOKIE_TYPES = [
    {
        name: "Cookies techniques essentiels",
        required: true,
        purpose: "Nécessaires au fonctionnement de la plateforme (authentification, session, préférences de langue). Ne peuvent pas être désactivés.",
        examples: ["session_id", "csrf_token", "lang_pref"],
        duration: "Session ou 30 jours",
    },
    {
        name: "Cookies analytiques",
        required: false,
        purpose: "Mesure d'audience anonymisée pour améliorer l'expérience utilisateur. Aucune donnée personnelle n'est transmise à des tiers.",
        examples: ["_ga", "_gid", "ksm_session_analytics"],
        duration: "13 mois",
    },
    {
        name: "Cookies de performance",
        required: false,
        purpose: "Suivi des performances de chargement des pages et détection des erreurs techniques.",
        examples: ["ksm_perf"],
        duration: "30 jours",
    },
];

export default function PolitiqueCookiesPage() {
    return (
        <div className="bg-white py-20 px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Politique de cookies</h1>
                <p className="text-gray-400 text-sm mb-10">Dernière mise à jour : juin 2025</p>

                <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
                    <p>
                        KSM utilise des cookies et technologies similaires pour faire fonctionner la plateforme, analyser
                        son utilisation et améliorer l'expérience utilisateur.
                    </p>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Qu'est-ce qu'un cookie ?</h2>
                        <p>
                            Un cookie est un petit fichier texte déposé sur votre appareil lors de la visite d'un site web.
                            Il permet de mémoriser des informations sur votre session et vos préférences.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-4">Types de cookies utilisés</h2>
                        <div className="space-y-4">
                            {COOKIE_TYPES.map((c) => (
                                <div key={c.name} className="rounded-xl border border-gray-100 p-5">
                                    <div className="flex items-center gap-2 mb-2">
                                        <h3 className="font-semibold text-gray-900">{c.name}</h3>
                                        <span
                                            className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                                                c.required
                                                    ? "bg-gray-100 text-gray-600"
                                                    : "bg-amber-50 text-amber-700 border border-amber-200"
                                            }`}
                                        >
                                            {c.required ? "Obligatoire" : "Optionnel"}
                                        </span>
                                    </div>
                                    <p className="text-gray-500 mb-3">{c.purpose}</p>
                                    <div className="flex flex-wrap gap-1 mb-2">
                                        {c.examples.map((ex) => (
                                            <code
                                                key={ex}
                                                className="bg-gray-50 border border-gray-100 text-gray-600 text-xs px-2 py-0.5 rounded"
                                            >
                                                {ex}
                                            </code>
                                        ))}
                                    </div>
                                    <p className="text-xs text-gray-400">Durée de conservation : {c.duration}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">Gérer vos préférences</h2>
                        <p>
                            Vous pouvez accepter ou refuser les cookies non essentiels depuis la bannière qui s'affiche à
                            votre première visite. Vous pouvez également modifier vos préférences à tout moment depuis votre navigateur :
                        </p>
                        <ul className="mt-2 space-y-1 list-disc list-inside text-gray-500">
                            <li>Chrome : Paramètres &gt; Confidentialité &gt; Cookies</li>
                            <li>Firefox : Options &gt; Vie privée &gt; Cookies</li>
                            <li>Safari : Préférences &gt; Confidentialité</li>
                        </ul>
                        <p className="mt-3 text-gray-500">
                            La désactivation des cookies techniques essentiels peut rendre certaines fonctionnalités de la
                            plateforme indisponibles.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">Contact</h2>
                        <p>
                            Pour toute question sur notre utilisation des cookies :{" "}
                            <a href="mailto:dpo@ksm-platform.com" className="text-blue-600 hover:underline">
                                dpo@ksm-platform.com
                            </a>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
