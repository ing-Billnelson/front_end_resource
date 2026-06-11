import {
  ShoppingCart,
  Users,
  Truck,
  FileText,
  UserCog,
  Settings,
  LayoutDashboard,
  BookOpen,
  PackagePlus,
  PackageSearch,
  Warehouse,
  FileClock,
  ShieldCheck,
  History,
  PenSquare,
  ArrowRightLeft,
  Replace,
  Users2,
  Briefcase,
  UserPlus,
  CalendarCheck,
  BarChart2,
  ClipboardCheck,
  Calculator,
  Landmark,
  CreditCard,
  Receipt,
  TrendingUp,
  FileBarChart,
  Building2,
  FolderOpen,
  Cpu,
  Banknote,
  Scale,
  UserCheck,
  Wallet,
  RefreshCw,
  Package,
  HardDrive,
  FileCheck2,
  Network,
  DollarSign,
} from "lucide-react";

export type SidebarLink = {
  title: string;
  label?: string;
  icon: React.ElementType;
  href: string;
  color?: string;
  bg?: string;
  countKey?: string; // key in the counts map for badge display
};

export type Module = {
  name: string;
  icon: React.ElementType;
  composeActionLabel: string;
  sidebarLinks: SidebarLink[];
  color?: string;
  bg?: string;
};

export const moduleKeys = [
  "ventes",
  "tiers",
  "stock",
  "comptabilite",
  "tresorerie",
  "caisse",
  "rh",
  "ressources",
  "documents",
  "personnel",
  "parametres",
] as const;
export type ModuleKey = typeof moduleKeys[number];

export const modules: Record<ModuleKey, Module> = {
  tiers: {
    name: "Tiers",
    icon: Users2,
    composeActionLabel: "Nouveau Tiers",
    color: "#1a73e8",
    bg: "#e8f0fe",
    sidebarLinks: [
      { title: "Tableau de Bord", icon: LayoutDashboard, href: "/tiers",              color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Clients",         icon: Users,           href: "/tiers/clients",      color: "#34a853", bg: "#e6f4ea", countKey: "client" },
      { title: "Fournisseurs",    icon: Truck,           href: "/tiers/fournisseurs", color: "#e53935", bg: "#fce8e6", countKey: "fournisseur" },
      { title: "Commerciaux",     icon: Briefcase,       href: "/tiers/commerciaux",  color: "#f29900", bg: "#fef7e0", countKey: "commercial" },
      { title: "Prospects",       icon: UserPlus,        href: "/tiers/prospects",    color: "#00897b", bg: "#e0f2f1", countKey: "prospect" },
      { title: "Actions CRM",     icon: CalendarCheck,   href: "/tiers/actions",      color: "#8e24aa", bg: "#f3e8fd" },
      { title: "Complétude Comptable", icon: ClipboardCheck, href: "/tiers/completude", color: "#1565c0", bg: "#e3f2fd" },
      { title: "Statistiques",    icon: BarChart2,       href: "/tiers/stats",        color: "#5f6368", bg: "#f1f3f4" },
    ],
  },
  ventes: {
    name: "Ventes",
    icon: ShoppingCart,
    composeActionLabel: "Nouveau",
    color: "#34a853",
    bg: "#e6f4ea",
    sidebarLinks: [
      { title: "Tableau de Bord",   icon: LayoutDashboard, href: "/dashboard",         color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Saisie Commande",   icon: PenSquare,       href: "/sales/new-order",   color: "#34a853", bg: "#e6f4ea" },
      { title: "Journal Commandes", icon: BookOpen,        href: "/sales/order-journal",color: "#f29900", bg: "#fef7e0" },
      { title: "Commandes",         icon: ShoppingCart,    href: "/sales/orders",      color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Factures",          icon: FileText,        href: "/invoices",          color: "#8e24aa", bg: "#f3e8fd" },
      { title: "Clients",           icon: Users,           href: "/customers",         color: "#34a853", bg: "#e6f4ea" },
      { title: "Fournisseurs",      icon: Truck,           href: "/suppliers",         color: "#e53935", bg: "#fce8e6" },
      { title: "Produits",          icon: Package,         href: "/products",          color: "#00897b", bg: "#e0f2f1" },
    ],
  },
  stock: {
    name: "Stock",
    icon: Warehouse,
    composeActionLabel: "Nouvel Article",
    color: "#f29900",
    bg: "#fef7e0",
    sidebarLinks: [
      { title: "État des Stocks",   icon: PackageSearch,  href: "/stock/status",          color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Mouvements",        icon: PackagePlus,    href: "/stock/entries",         color: "#34a853", bg: "#e6f4ea" },
      { title: "Transferts",        icon: ArrowRightLeft, href: "/stock/transfer",        color: "#f29900", bg: "#fef7e0" },
      { title: "Transformations",   icon: Replace,        href: "/stock/transformation",  color: "#8e24aa", bg: "#f3e8fd" },
      { title: "Journal Mouvements",icon: FileClock,      href: "/stock/journal",         color: "#00897b", bg: "#e0f2f1" },
      { title: "Inventaire",        icon: BookOpen,       href: "/stock/inventory",       color: "#e53935", bg: "#fce8e6" },
      { title: "Articles",          icon: ShoppingCart,   href: "/products",              color: "#1565c0", bg: "#e3f2fd" },
      { title: "Entrepôts",         icon: Warehouse,      href: "/stock/warehouses",      color: "#5f6368", bg: "#f1f3f4" },
    ],
  },
  comptabilite: {
    name: "Comptabilité",
    icon: Calculator,
    composeActionLabel: "Nouvelle Écriture",
    color: "#8e24aa",
    bg: "#f3e8fd",
    sidebarLinks: [
      { title: "Tableau de Bord",      icon: LayoutDashboard, href: "/accounting/dashboard",         color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Écritures",            icon: PenSquare,       href: "/accounting/entries",           color: "#34a853", bg: "#e6f4ea" },
      { title: "Plan Comptable",       icon: BookOpen,        href: "/accounting/accounts",          color: "#8e24aa", bg: "#f3e8fd" },
      { title: "Journaux",             icon: FileClock,       href: "/accounting/journals",          color: "#f29900", bg: "#fef7e0" },
      { title: "Factures Comptables",  icon: FileText,        href: "/accounting/invoices",          color: "#00897b", bg: "#e0f2f1" },
      { title: "Immobilisations",      icon: HardDrive,       href: "/accounting/fixed-assets",      color: "#e53935", bg: "#fce8e6" },
      { title: "Déclarations Fiscales",icon: FileCheck2,      href: "/accounting/tax-declarations",  color: "#1565c0", bg: "#e3f2fd" },
      { title: "Exercices & Périodes", icon: CalendarCheck,   href: "/accounting/fiscal-years",      color: "#00897b", bg: "#e0f2f1" },
      { title: "Rapports Financiers",  icon: FileBarChart,    href: "/accounting/reports",           color: "#5f6368", bg: "#f1f3f4" },
      { title: "Audit Comptable",      icon: History,         href: "/accounting/audit",             color: "#8e24aa", bg: "#f3e8fd" },
    ],
  },
  tresorerie: {
    name: "Trésorerie",
    icon: Landmark,
    composeActionLabel: "Nouveau Compte",
    color: "#00897b",
    bg: "#e0f2f1",
    sidebarLinks: [
      { title: "Comptes Bancaires",   icon: Landmark,      href: "/treasury/bank-accounts",   color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Relevés Bancaires",   icon: FileText,      href: "/treasury/statements",      color: "#34a853", bg: "#e6f4ea" },
      { title: "Transactions",        icon: ArrowRightLeft,href: "/treasury/transactions",    color: "#00897b", bg: "#e0f2f1" },
      { title: "Rapprochements",      icon: RefreshCw,     href: "/treasury/reconciliations", color: "#f29900", bg: "#fef7e0" },
      { title: "Chèques",             icon: FileCheck2,    href: "/treasury/checks",          color: "#e53935", bg: "#fce8e6" },
      { title: "Référentiel Bancaire",icon: Building2,     href: "/treasury/banks",           color: "#5f6368", bg: "#f1f3f4" },
    ],
  },
  caisse: {
    name: "Caisse",
    icon: CreditCard,
    composeActionLabel: "Nouvelle Session",
    color: "#e53935",
    bg: "#fce8e6",
    sidebarLinks: [
      { title: "Tableau de Bord",    icon: LayoutDashboard,href: "/cashier/dashboard",  color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Sessions de Caisse", icon: CreditCard,     href: "/cashier/sessions",   color: "#e53935", bg: "#fce8e6" },
      { title: "Factures Caisse",    icon: Receipt,        href: "/cashier/bills",      color: "#34a853", bg: "#e6f4ea" },
      { title: "Mouvements",         icon: ArrowRightLeft, href: "/cashier/movements",  color: "#f29900", bg: "#fef7e0" },
      { title: "Caisses & Caissiers",icon: Wallet,         href: "/cashier/registers",  color: "#00897b", bg: "#e0f2f1" },
      { title: "Rapports",           icon: BarChart2,      href: "/cashier/reports",    color: "#5f6368", bg: "#f1f3f4" },
    ],
  },
  rh: {
    name: "RH",
    icon: UserCheck,
    composeActionLabel: "Nouvel Employé",
    color: "#f29900",
    bg: "#fef7e0",
    sidebarLinks: [
      { title: "Employés",        icon: Users,       href: "/hrm/employees",   color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Rôles & Droits",  icon: ShieldCheck, href: "/hrm/roles",       color: "#e53935", bg: "#fce8e6" },
      { title: "Congés & Absences",icon: CalendarCheck,href: "/hrm/leaves",    color: "#34a853", bg: "#e6f4ea" },
      { title: "Paie",            icon: DollarSign,  href: "/hrm/payroll",     color: "#f29900", bg: "#fef7e0" },
      { title: "Notes de Frais",  icon: Receipt,     href: "/hrm/expenses",    color: "#00897b", bg: "#e0f2f1" },
      { title: "Ordres de Mission",icon: Briefcase,  href: "/hrm/missions",    color: "#8e24aa", bg: "#f3e8fd" },
      { title: "Formation",       icon: BookOpen,    href: "/hrm/training",    color: "#1565c0", bg: "#e3f2fd" },
      { title: "Recrutement",     icon: UserPlus,    href: "/hrm/recruitment", color: "#00897b", bg: "#e0f2f1" },
      { title: "KPI RH",          icon: TrendingUp,  href: "/hrm/kpi",         color: "#5f6368", bg: "#f1f3f4" },
    ],
  },
  ressources: {
    name: "Ressources",
    icon: Cpu,
    composeActionLabel: "Nouvelle Ressource",
    color: "#1565c0",
    bg: "#e3f2fd",
    sidebarLinks: [
      { title: "Ressources",       icon: Cpu,       href: "/resources",          color: "#1565c0", bg: "#e3f2fd" },
      { title: "Actifs",           icon: HardDrive, href: "/resources/assets",   color: "#f29900", bg: "#fef7e0" },
      { title: "Portefeuille Actifs",icon: Scale,   href: "/resources/portfolio",color: "#34a853", bg: "#e6f4ea" },
      { title: "Espaces Physiques",icon: Building2, href: "/resources/spaces",   color: "#8e24aa", bg: "#f3e8fd" },
    ],
  },
  documents: {
    name: "Documents",
    icon: FolderOpen,
    composeActionLabel: "Nouveau Document",
    color: "#5f6368",
    bg: "#f1f3f4",
    sidebarLinks: [
      { title: "Hub Documentaire",icon: FolderOpen, href: "/documents",              color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Gouvernance",      icon: ShieldCheck,href: "/documents/governance",   color: "#e53935", bg: "#fce8e6" },
      { title: "Points d'Intérêt",icon: Network,    href: "/documents/poi",          color: "#34a853", bg: "#e6f4ea" },
      { title: "Observabilité",    icon: BarChart2,  href: "/documents/observability",color: "#8e24aa", bg: "#f3e8fd" },
      { title: "Blockchain",       icon: Banknote,   href: "/documents/blockchain",   color: "#00897b", bg: "#e0f2f1" },
    ],
  },
  personnel: {
    name: "Personnel",
    icon: UserCog,
    composeActionLabel: "Nouvel Utilisateur",
    color: "#1a73e8",
    bg: "#e8f0fe",
    sidebarLinks: [
      { title: "Utilisateurs",    icon: Users,      href: "/settings/users",  color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Profils & Droits",icon: ShieldCheck,href: "/settings/roles",  color: "#e53935", bg: "#fce8e6" },
      { title: "Piste d'audit",   icon: History,    href: "/settings/audits", color: "#8e24aa", bg: "#f3e8fd" },
    ],
  },
  parametres: {
    name: "Paramètres",
    icon: Settings,
    composeActionLabel: "Ajouter",
    color: "#5f6368",
    bg: "#f1f3f4",
    sidebarLinks: [
      { title: "Société",           icon: Building2, href: "/settings/company",       color: "#1a73e8", bg: "#e8f0fe" },
      { title: "Exercices Fiscaux", icon: BookOpen,  href: "/settings/fiscal-years",  color: "#1565c0", bg: "#e3f2fd" },
      { title: "Agences",           icon: Landmark,  href: "/settings/agencies",      color: "#34a853", bg: "#e6f4ea" },
      { title: "Acteurs Métier",    icon: Briefcase, href: "/settings/business-actor",color: "#f29900", bg: "#fef7e0" },
      { title: "Options Générales", icon: Settings,  href: "/settings/general",       color: "#5f6368", bg: "#f1f3f4" },
    ],
  },
};
