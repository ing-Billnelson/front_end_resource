import type { Metadata } from "next";

export const metadata: Metadata = { title: "Politique de confidentialité — KSM" };

export default function PolitiqueConfidentialitePage() {
    return (
        <div className="bg-white py-20 px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Politique de confidentialité</h1>
                <p className="text-gray-400 text-sm mb-10">Dernière mise à jour : juin 2025</p>

                <div className="space-y-8 text-sm text-gray-600 leading-relaxed">
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">1. Données collectées</h2>
                        <p>KSM collecte les données suivantes :</p>
                        <ul className="mt-2 space-y-1 list-disc list-inside text-gray-500">
                            <li>Données d'identité : nom, prénom, email, numéro de téléphone</li>
                            <li>Données d'entreprise : raison sociale, RCCM, NIU, adresse</li>
                            <li>Données de connexion : adresse IP, navigateur, horodatage</li>
                            <li>Données métier : clients, factures, stock, paie — saisies par l'utilisateur</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">2. Finalités du traitement</h2>
                        <p>Vos données sont utilisées pour :</p>
                        <ul className="mt-2 space-y-1 list-disc list-inside text-gray-500">
                            <li>Fournir et améliorer le service KSM</li>
                            <li>Gérer votre compte et votre abonnement</li>
                            <li>Vous envoyer des notifications liées au service</li>
                            <li>Détecter et prévenir les fraudes</li>
                            <li>Respecter nos obligations légales</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">3. Base légale</h2>
                        <p>
                            Le traitement est fondé sur l'exécution du contrat de service (CGU), le consentement pour les
                            communications marketing, et les obligations légales applicables au Cameroun.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">4. Conservation des données</h2>
                        <p>
                            Les données de compte sont conservées pendant la durée de l'abonnement et 30 jours après la résiliation.
                            Les données comptables et fiscales sont conservées 10 ans conformément à la législation OHADA.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">5. Partage des données</h2>
                        <p>
                            KSM ne vend pas vos données. Elles peuvent être partagées avec des sous-traitants techniques
                            (hébergement, paiement) dans le strict cadre de la fourniture du service, liés par des accords de confidentialité.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">6. Vos droits</h2>
                        <p>Conformément à la réglementation applicable, vous disposez des droits suivants :</p>
                        <ul className="mt-2 space-y-1 list-disc list-inside text-gray-500">
                            <li>Droit d'accès à vos données</li>
                            <li>Droit de rectification</li>
                            <li>Droit à l'effacement (« droit à l'oubli »)</li>
                            <li>Droit à la portabilité des données</li>
                            <li>Droit d'opposition au traitement</li>
                        </ul>
                        <p className="mt-3">
                            Pour exercer ces droits : <a href="mailto:dpo@ksm-platform.com" className="text-blue-600 hover:underline">dpo@ksm-platform.com</a>
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">7. Sécurité</h2>
                        <p>
                            KSM met en œuvre des mesures techniques et organisationnelles appropriées : chiffrement TLS en transit,
                            chiffrement AES-256 au repos, contrôles d'accès stricts, audits de sécurité réguliers.
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg font-bold text-gray-900 mb-2">8. Contact DPO</h2>
                        <p>
                            Délégué à la Protection des Données :<br />
                            <a href="mailto:dpo@ksm-platform.com" className="text-blue-600 hover:underline">dpo@ksm-platform.com</a><br />
                            KSM Kernel Solutions SARL, Akwa, Douala, Cameroun
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
