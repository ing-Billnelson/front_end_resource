import type { Metadata } from "next";

export const metadata: Metadata = { title: "Mentions légales — KSM" };

export default function MentionsLegalesPage() {
    return (
        <div className="bg-white py-20 px-6 lg:px-8">
            <div className="max-w-3xl mx-auto prose prose-gray prose-sm">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Mentions légales</h1>
                <p className="text-gray-400 text-sm mb-10">Dernière mise à jour : juin 2025</p>

                <h2>Éditeur du site</h2>
                <p>
                    <strong>KSM Kernel Solutions SARL</strong><br />
                    Capital social : 1 000 000 FCFA<br />
                    Siège social : Akwa, Douala, Cameroun<br />
                    N° RCCM : RC/DLA/2020/B/XXXX<br />
                    N° Contribuable (NIU) : M0000000000X<br />
                    Email : legal@ksm-platform.com
                </p>

                <h2>Directeur de la publication</h2>
                <p>Le directeur général de KSM Kernel Solutions SARL.</p>

                <h2>Hébergement</h2>
                <p>
                    Le site et les données sont hébergés sur des serveurs situés en Afrique.<br />
                    Les données utilisateurs ne quittent pas le continent africain sauf mention contraire explicite.
                </p>

                <h2>Propriété intellectuelle</h2>
                <p>
                    L'ensemble du contenu de ce site (textes, images, logos, code) est protégé par le droit camerounais et les
                    conventions internationales sur la propriété intellectuelle. Toute reproduction, même partielle,
                    est strictement interdite sans autorisation écrite préalable.
                </p>

                <h2>Données personnelles</h2>
                <p>
                    Conformément à la loi camerounaise n° 2010/012 du 21 décembre 2010 relative à la cybersécurité et à la
                    cybercriminalité, vous disposez d'un droit d'accès, de rectification et de suppression de vos données personnelles.
                    Pour exercer ces droits, contactez-nous à : dpo@ksm-platform.com
                </p>

                <h2>Cookies</h2>
                <p>
                    Ce site utilise des cookies techniques nécessaires à son fonctionnement et des cookies analytiques anonymisés.
                    Voir notre <a href="/legal/politique-cookies" className="text-blue-600 hover:underline">politique cookies</a>.
                </p>

                <h2>Limitation de responsabilité</h2>
                <p>
                    KSM Kernel Solutions ne saurait être tenu responsable des dommages directs ou indirects résultant
                    de l'utilisation ou de l'impossibilité d'utilisation du site ou des services.
                </p>
            </div>
        </div>
    );
}
