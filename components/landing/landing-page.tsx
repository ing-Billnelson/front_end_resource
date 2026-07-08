"use client";

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import {
  ArrowRight, ChevronRight, X,
  Calculator, Landmark, CreditCard, UserCheck,
  Cpu, FolderOpen, ShoppingCart, Users2,
  Warehouse, CheckCircle, TrendingUp,
  RefreshCw, BarChart2, Star,
  Clock, Building2, Truck, Target,
} from 'lucide-react';
import { MarketingNavbar } from './marketing-navbar';
import { MarketingFooter } from './marketing-footer';
import { LoginModal } from './login-modal';
import { TiersOdooComparison } from './tiers-odoo-comparison';

// ─── Problèmes résolus ────────────────────────────────────────────────────────

const PAIN_POINTS = [
  {
    before: 'Vos clients sont dans Excel, vos fournisseurs dans WhatsApp, vos prospects dans un carnet…',
    after: 'Clients, fournisseurs, prospects et commerciaux — un seul répertoire centralisé.',
  },
  {
    before: 'Vous ne savez plus qui relancer, ni quand le dernier contact a eu lieu.',
    after: 'Historique complet, actions CRM et alertes de relance automatiques.',
  },
  {
    before: 'Chaque nouveau tiers implique une ressaisie dans la vente, la compta et la trésorerie.',
    after: 'Un tiers créé une fois est réutilisé partout : commandes, factures, paiements, portail.',
  },
];

// ─── Avantages clés ───────────────────────────────────────────────────────────

const BENEFITS = [
  {
    icon: RefreshCw,
    title: 'Zéro ressaisie',
    description:
      'Vente, stock, comptabilité, trésorerie — chaque action dans un module met à jour les autres automatiquement. Fini les doubles saisies et les erreurs de recopie.',
  },
  {
    icon: BarChart2,
    title: 'Visibilité en temps réel',
    description:
      'Vos stocks, votre chiffre d\'affaires, votre solde de trésorerie et votre résultat comptable sont disponibles à tout instant, depuis n\'importe où.',
  },
  {
    icon: CheckCircle,
    title: 'Conforme OHADA',
    description:
      'Le plan comptable OHADA est intégré nativement. Vos déclarations fiscales, votre bilan et votre compte de résultat sont générés en quelques clics.',
  },
];

// ─── Modules en langage métier ────────────────────────────────────────────────

const MODULES = [
  {
    key: 'tiers',
    icon: Users2,
    color: '#2563EB',
    bg: '#EFF6FF',
    title: 'Clients & Fournisseurs',
    pitch: 'Ne perdez plus jamais un client.',
    description:
      'Centralisez tous vos contacts — clients, fournisseurs, prospects et commerciaux — dans un seul répertoire. Suivez chaque échange, planifiez vos relances et convertissez vos prospects en clients en un clic.',
    outcomes: [
      'Historique complet de chaque relation commerciale',
      'Alertes de relance automatiques',
      'Conversion prospect → client sans ressaisie',
      'Portail de connexion pour vos clients et fournisseurs',
    ],
  },
  {
    key: 'ventes',
    icon: ShoppingCart,
    color: '#16A34A',
    bg: '#F0FDF4',
    title: 'Ventes & Commandes',
    pitch: 'De la commande à l\'encaissement, sans effort.',
    description:
      'Saisissez une commande, confirmez-la, et laissez KSM faire le reste : génération de la facture, mise à jour du stock, écriture comptable. Votre équipe commerciale se concentre sur la vente, pas sur la paperasse.',
    outcomes: [
      'Commande → facture en un clic',
      'Bon de livraison généré automatiquement',
      'Paiement enregistré instantanément en caisse ou en banque',
      'Suivi du journal des ventes en temps réel',
    ],
  },
  {
    key: 'stock',
    icon: Warehouse,
    color: '#D97706',
    bg: '#FFFBEB',
    title: 'Stock & Inventaire',
    pitch: 'Sachez exactement ce que vous avez, où, et quand.',
    description:
      'Suivez vos marchandises de la réception à la livraison, entre vos entrepôts, jusqu\'à la transformation en produit fini. Inventaires guidés, alertes de rupture et traçabilité totale des mouvements.',
    outcomes: [
      'État des stocks en temps réel par entrepôt',
      'Alertes de seuil minimum automatiques',
      'Transferts inter-entrepôts en quelques secondes',
      'Inventaires organisés, guidés, validés',
    ],
  },
  {
    key: 'comptabilite',
    icon: Calculator,
    color: '#7C3AED',
    bg: '#F5F3FF',
    title: 'Comptabilité',
    pitch: 'Vos comptes à jour, sans expertise comptable particulière.',
    description:
      'Le plan comptable OHADA est préchargé. Chaque vente, achat et mouvement de caisse génère automatiquement l\'écriture comptable. Votre bilan, votre résultat et votre balance sont disponibles à tout moment.',
    outcomes: [
      'Plan comptable OHADA prêt à l\'emploi',
      'Écritures automatiques depuis les ventes et achats',
      'Bilan, résultat et balance en un clic',
      'Déclarations fiscales simplifiées',
    ],
  },
  {
    key: 'tresorerie',
    icon: Landmark,
    color: '#0891B2',
    bg: '#ECFEFF',
    title: 'Trésorerie & Banque',
    pitch: 'Votre argent sous contrôle, vos banques synchronisées.',
    description:
      'Importez vos relevés bancaires, rapprochez-les automatiquement de vos écritures comptables et suivez votre solde réel en permanence. Plus besoin d\'attendre la fin du mois pour savoir où vous en êtes.',
    outcomes: [
      'Import de relevés bancaires automatisé',
      'Rapprochement bancaire en quelques secondes',
      'Solde de trésorerie instantané',
      'Gestion des chèques et règlements',
    ],
  },
  {
    key: 'caisse',
    icon: CreditCard,
    color: '#DC2626',
    bg: '#FFF1F2',
    title: 'Caisse',
    pitch: 'Encaissez vite. Clôturez sereinement.',
    description:
      'Ouvrez une session de caisse, encaissez vos clients, gérez vos fonds et clôturez en fin de journée avec un rapport complet. KSM comptabilise tout automatiquement.',
    outcomes: [
      'Ouverture et clôture de caisse en un clic',
      'Rapport de caisse journalier automatique',
      'Encaissement espèces, chèque ou mobile money',
      'Écritures comptables générées à la clôture',
    ],
  },
  {
    key: 'rh',
    icon: UserCheck,
    color: '#DB2777',
    bg: '#FDF2F8',
    title: 'Ressources Humaines',
    pitch: 'Gérez vos équipes sans vous noyer dans les documents.',
    description:
      'De l\'embauche au bulletin de salaire, en passant par les congés et les notes de frais — KSM couvre tout le cycle RH de vos employés, avec les déclarations sociales conformes.',
    outcomes: [
      'Bulletins de salaire générés automatiquement',
      'Gestion des congés et absences en ligne',
      'Notes de frais approuvées en quelques clics',
      'Déclarations sociales simplifiées',
    ],
  },
  {
    key: 'ressources',
    icon: Cpu,
    color: '#0D9488',
    bg: '#F0FDFA',
    title: 'Matériel & Équipements',
    pitch: 'Sachez où est chaque bien de l\'entreprise.',
    description:
      'Suivez le cycle de vie de vos équipements, véhicules et matériels — de l\'acquisition à la mise au rebut. Planifiez la maintenance et évitez les mauvaises surprises.',
    outcomes: [
      'Inventaire de tous les biens de l\'entreprise',
      'Planification des maintenances préventives',
      'Amortissements calculés automatiquement',
      'Affectation par site ou par employé',
    ],
  },
  {
    key: 'documents',
    icon: FolderOpen,
    color: '#64748B',
    bg: '#F8FAFC',
    title: 'Documents & Conformité',
    pitch: 'Vos documents toujours disponibles, toujours conformes.',
    description:
      'Centralisez tous vos documents contractuels, administratifs et réglementaires. Définissez des politiques de validation, recevez des alertes d\'expiration et assurez la traçabilité de chaque pièce.',
    outcomes: [
      'Classement centralisé de tous vos documents',
      'Alertes d\'expiration de contrats et licences',
      'Validation et circuit de signature intégrés',
      'Historique complet des modifications',
    ],
  },
];

// ─── Témoignages ──────────────────────────────────────────────────────────────

const TESTIMONIALS = [
  {
    quote:
      'Avant KSM, on perdait une journée entière à réconcilier les ventes avec la compta. Maintenant c\'est instantané.',
    name: 'Directeur Administratif',
    company: 'Entreprise de distribution, Douala',
  },
  {
    quote:
      'On a enfin une vue claire sur notre trésorerie. On sait chaque matin combien on a réellement.',
    name: 'Responsable Financier',
    company: 'PME industrielle, Yaoundé',
  },
  {
    quote:
      'La mise en place a pris deux semaines. Nos commerciaux ont pris en main le CRM en une journée.',
    name: 'Directeur Commercial',
    company: 'Société de services, Bafoussam',
  },
];

// ─── Étapes ───────────────────────────────────────────────────────────────────

const STEPS = [
  {
    number: '01',
    title: 'Créez votre espace',
    description:
      'Inscription en quelques minutes. Vos paramètres de base (société, devise, plan comptable) sont préconfigurés selon votre secteur.',
  },
  {
    number: '02',
    title: 'Importez vos données',
    description:
      'Clients, fournisseurs, produits et stock initial peuvent être importés via fichier Excel. Pas de saisie manuelle fastidieuse.',
  },
  {
    number: '03',
    title: 'Opérez au quotidien',
    description:
      'Saisissez vos premières commandes, encaissez vos clients, suivez votre stock. KSM s\'occupe de la comptabilité en coulisses.',
  },
];

// ─── Hook compteur animé ──────────────────────────────────────────────────────

function useCounter(target: number, duration = 1400, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let t0: number | null = null;
    const tick = (ts: number) => {
      if (!t0) t0 = ts;
      const p = Math.min((ts - t0) / duration, 1);
      setCount(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(tick);
      else setCount(target);
    };
    requestAnimationFrame(tick);
  }, [target, duration, start]);
  return count;
}

function StatItem({ value, label, start }: { value: number; label: string; start: boolean }) {
  const count = useCounter(value, 1400, start);
  return (
    <div className="text-center">
      <div className="text-4xl font-bold text-white tabular-nums">{count.toLocaleString()}+</div>
      <div className="mt-1 text-sm text-blue-200 font-medium">{label}</div>
    </div>
  );
}

// ─── Landing Page ─────────────────────────────────────────────────────────────

export function LandingPage() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [activeModule, setActiveModule] = useState(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setStatsVisible(true); },
      { threshold: 0.4 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const mod = MODULES[activeModule];

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased">

      {/* ── Navigation ── */}
      <MarketingNavbar />

      {/* ── Hero Tiers ── */}
      <section className="relative overflow-hidden pt-16 pb-28">
        <div className="absolute inset-0 bg-gradient-to-br from-white via-[#EFF6FF] to-[#FFF4EC]" />
        {/* Brand color blobs */}
        <div className="pointer-events-none absolute -top-24 right-[18%] h-72 w-72 rounded-full bg-[#F27121]/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-28 left-0 h-80 w-80 rounded-full bg-[#1a73e8]/20 blur-3xl" />
        {/* Illustration collée au bord droit */}
        <div className="pointer-events-none absolute inset-y-0 right-0 hidden lg:flex w-[min(34vw,420px)] items-center justify-end">
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#F27121]/15 to-transparent" />
          <img
            src="/branding/ksm-hero-illustration.png"
            alt=""
            aria-hidden
            className="relative z-[1] h-full max-h-[620px] w-auto object-contain object-right select-none drop-shadow-xl"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-left lg:pr-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-[#F27121]/30 text-[#0B1F3A] text-xs font-semibold tracking-wide uppercase mb-8 shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#F27121]" />
              Clients · Fournisseurs · Prospects
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-[#0B1F3A] leading-[1.08] mb-6">
              Vos clients, fournisseurs et prospects —{' '}
              <span className="text-[#1a73e8]">au même endroit.</span>
            </h1>

            <p className="text-lg md:text-xl text-[#5f6368] max-w-xl leading-relaxed mb-10">
              Centralisez chaque relation commerciale, suivez vos relances et donnez à vos tiers
              un portail libre-service. Une plateforme unique, sécurisée et conforme, pensée pour
              les entreprises africaines.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                size="lg"
                onClick={() => setIsLoginOpen(true)}
                className="bg-[#F27121] hover:bg-[#d95f14] text-white gap-2 rounded-xl px-8 py-3 text-base font-semibold shadow-lg shadow-orange-200"
              >
                Accéder à mes tiers <ArrowRight className="h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => setIsLoginOpen(true)}
                className="gap-2 rounded-xl px-8 py-3 text-base border-[#1a73e8]/30 text-[#1a73e8] hover:bg-[#e8f0fe]"
              >
                Créer un compte
              </Button>
            </div>

            <div className="flex flex-wrap items-center gap-6 text-sm text-[#5f6368]">
              <span className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#F27121]" />
                Mise en route &lt; 1 jour
              </span>
              <span className="flex items-center gap-2">
                <Building2 className="h-4 w-4 text-[#1a73e8]" />
                Multi-organisations &amp; portail tiers
              </span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-lg lg:mr-auto xl:mr-[8%]">
            {/* Mobile / tablette : illustration en bandeau sous le texte */}
            <img
              src="/branding/ksm-hero-illustration.png"
              alt=""
              aria-hidden
              className="lg:hidden mx-auto mb-6 w-64 max-w-full object-contain opacity-95"
            />
            <div className="rounded-3xl border border-[#dadce0] bg-white p-3 shadow-xl shadow-blue-100/60 overflow-hidden">
              <img
                src="/branding/ksm-ui-preview.png"
                alt="Aperçu du module Clients KSM"
                className="w-full rounded-2xl object-cover object-top max-h-[360px]"
              />
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-[#0B1F3A]">Répertoire clients</p>
                  <p className="text-xs text-[#5f6368]">Recherche, filtres et actions en un clin d&apos;œil</p>
                </div>
                <span className="rounded-full bg-[#FFF4EC] px-3 py-1 text-xs font-semibold text-[#F27121] border border-[#F27121]/25">
                  Live
                </span>
              </div>
            </div>

            <div className="absolute -bottom-5 left-6 rounded-2xl border border-[#dadce0] bg-white px-4 py-3 shadow-lg">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FFF4EC]">
                  <CheckCircle className="h-5 w-5 text-[#F27121]" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-[#0B1F3A]">Portail tiers</p>
                  <p className="text-xs text-[#5f6368]">Identifiants envoyés par e-mail</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Problèmes résolus ── */}
      <section id="pourquoi" className="py-20 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Vos tiers méritent mieux qu&apos;un fichier Excel
            </h2>
            <p className="text-gray-500 text-lg">KSM centralise chaque relation commerciale — du premier contact au portail client.</p>
          </div>

          <div className="space-y-4">
            {PAIN_POINTS.map((p, i) => (
              <div key={i} className="grid md:grid-cols-2 gap-4">
                <div className="bg-white rounded-2xl p-6 border border-red-100">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-red-50 border border-red-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <X className="h-3 w-3 text-red-400" />
                    </span>
                    <p className="text-gray-600 leading-relaxed">{p.before}</p>
                  </div>
                </div>
                <div className="bg-white rounded-2xl p-6 border border-green-100">
                  <div className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-green-50 border border-green-200 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="h-3 w-3 text-green-500" />
                    </span>
                    <p className="text-gray-700 font-medium leading-relaxed">{p.after}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Avantages ── */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ce que KSM change concrètement
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Pas des promesses. Des résultats mesurables dès les premières semaines.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {BENEFITS.map((b, idx) => (
              <div key={b.title} className="bg-white rounded-2xl p-8 border border-[#dadce0] shadow-sm">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-5 ${idx === 1 ? 'bg-[#FFF4EC]' : 'bg-[#e8f0fe]'}`}>
                  <b.icon className={`h-6 w-6 ${idx === 1 ? 'text-[#F27121]' : 'text-[#1a73e8]'}`} />
                </div>
                <h3 className="text-xl font-bold text-[#0B1F3A] mb-3">{b.title}</h3>
                <p className="text-[#5f6368] leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section ref={statsRef} className="py-16 bg-gradient-to-r from-[#0B1F3A] via-[#1a73e8] to-[#F27121] px-6 lg:px-8">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-blue-500">
          {[
            { value: 500, label: 'Entreprises utilisatrices' },
            { value: 9, label: 'Modules métier intégrés' },
            { value: 2000000, label: 'Transactions traitées' },
            { value: 98, label: '% de satisfaction client' },
          ].map((s, i) => (
            <StatItem key={i} value={s.value} label={s.label} start={statsVisible} />
          ))}
        </div>
      </section>

      {/* ── Modules interactif ── */}
      <section id="modules" className="py-24 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Tout ce dont votre entreprise a besoin
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Neuf domaines métier couverts. Choisissez ceux dont vous avez besoin aujourd'hui, activez les autres quand vous grandissez.
            </p>
          </div>

          <div className="grid lg:grid-cols-5 gap-px bg-gray-100 rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
            {/* Onglets modules */}
            <div className="lg:col-span-2 bg-white divide-y divide-gray-50">
              {MODULES.map((m, i) => {
                const Icon = m.icon;
                const isActive = activeModule === i;
                return (
                  <button
                    key={m.key}
                    onClick={() => setActiveModule(i)}
                    className={`w-full flex items-center gap-3 px-5 py-4 text-left transition-all border-l-2 ${isActive ? 'bg-gray-50 border-l-current' : 'border-l-transparent hover:bg-gray-50/60'}`}
                    style={isActive ? { borderLeftColor: m.color } : {}}
                  >
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors"
                      style={{ backgroundColor: isActive ? m.color : '#F3F4F6' }}>
                      <Icon className={`h-4 w-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className={`text-sm font-semibold truncate ${isActive ? 'text-gray-900' : 'text-gray-500'}`}>{m.title}</p>
                      <p className="text-xs text-gray-400 truncate mt-0.5">{m.pitch}</p>
                    </div>
                    {isActive && <ChevronRight className="h-4 w-4 text-gray-300 flex-shrink-0" />}
                  </button>
                );
              })}
            </div>

            {/* Détail module */}
            <div className="lg:col-span-3 bg-white p-8 lg:p-10">
              <div key={mod.key} className="h-full flex flex-col">
                <div className="flex items-start gap-4 mb-5">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0" style={{ backgroundColor: mod.color }}>
                    <mod.icon className="h-7 w-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900">{mod.title}</h3>
                    <p className="text-blue-600 font-medium mt-0.5">{mod.pitch}</p>
                  </div>
                </div>

                <p className="text-gray-600 leading-relaxed text-base mb-8">{mod.description}</p>

                <h4 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-4">Ce que vous pouvez faire</h4>
                <div className="grid sm:grid-cols-2 gap-3 flex-1">
                  {mod.outcomes.map((o, i) => (
                    <div key={i} className="flex items-start gap-3 p-4 rounded-xl hover:bg-gray-50 transition-colors cursor-default border border-gray-100">
                      <CheckCircle className="h-4 w-4 mt-0.5 flex-shrink-0" style={{ color: mod.color }} />
                      <span className="text-sm text-gray-700 leading-snug">{o}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <Button onClick={() => setIsLoginOpen(true)} className="gap-2 text-sm rounded-lg" style={{ backgroundColor: mod.color }}>
                    Activer {mod.title} <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Comparatif Yowyo vs Odoo — Tiers ── */}
      <TiersOdooComparison />

      {/* ── Comment ça marche ── */}
      <section id="comment" className="py-24 px-6 lg:px-8 bg-gray-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Opérationnel en moins d'une journée
            </h2>
            <p className="text-gray-500 text-lg">
              Pas de formation longue. Pas de consultant requis. Juste du bon sens.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {STEPS.map((s, i) => (
              <div key={i} className="relative">
                {i < STEPS.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gray-200 z-0" style={{ width: 'calc(100% - 2rem)', transform: 'translateX(1rem)' }} />
                )}
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-blue-100 flex items-center justify-center mb-6 shadow-sm">
                    <span className="text-2xl font-bold text-blue-600">{s.number}</span>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{s.title}</h3>
                  <p className="text-gray-500 leading-relaxed">{s.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Témoignages ── */}
      <section className="py-24 px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ils ont transformé leur quotidien
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t, i) => (
              <div key={i} className="bg-gray-50 rounded-2xl p-8 border border-gray-100 flex flex-col">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed flex-1 mb-6 italic">"{t.quote}"</p>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{t.name}</p>
                  <p className="text-gray-400 text-xs mt-0.5">{t.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Final ── */}
      <section className="relative overflow-hidden py-24 px-6 lg:px-8 bg-[#0B1F3A]">
        <img
          src="/branding/ksm-hero-illustration.png"
          alt=""
          aria-hidden
          className="pointer-events-none absolute left-0 bottom-0 w-72 md:w-96 opacity-30 object-contain select-none"
        />
        <div className="pointer-events-none absolute -right-10 top-0 h-64 w-64 rounded-full bg-[#F27121]/25 blur-2xl" />
        <div className="relative max-w-3xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Votre entreprise mérite<br />un seul système.
          </h2>
          <p className="text-blue-100 text-lg mb-10 leading-relaxed">
            Rejoignez les entreprises qui ont arrêté de jongler entre leurs outils et commencé à piloter depuis une seule interface.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => setIsLoginOpen(true)} className="bg-[#F27121] hover:bg-[#d95f14] text-white gap-2 rounded-xl px-8 py-3 text-base font-semibold shadow-lg shadow-orange-900/30">
              Démarrer gratuitement <ArrowRight className="h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" onClick={() => setIsLoginOpen(true)} className="border-white/30 text-white hover:bg-white/10 rounded-xl px-8 py-3 text-base">
              Se connecter
            </Button>
          </div>
          <p className="mt-6 text-sm text-blue-200/70">
            Aucune carte bancaire requise. Accès immédiat. Support en français inclus.
          </p>
        </div>
      </section>

      {/* ── Footer ── */}
      <MarketingFooter />

      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} />
    </div>
  );
}
