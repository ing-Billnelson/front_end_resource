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
};

export type Module = {
  name: string;
  icon: React.ElementType;
  composeActionLabel: string;
  sidebarLinks: SidebarLink[];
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
    sidebarLinks: [
      { title: "Tableau de Bord", icon: LayoutDashboard, href: "/tiers" },
      { title: "Clients", icon: Users, href: "/tiers/clients" },
      { title: "Fournisseurs", icon: Truck, href: "/tiers/fournisseurs" },
      { title: "Commerciaux", icon: Briefcase, href: "/tiers/commerciaux" },
      { title: "Prospects", icon: UserPlus, href: "/tiers/prospects" },
      { title: "Actions CRM", icon: CalendarCheck, href: "/tiers/actions" },
      { title: "Complétude Comptable", icon: ClipboardCheck, href: "/tiers/completude" },
      { title: "Statistiques", icon: BarChart2, href: "/tiers/stats" },
    ],
  },
  ventes: {
    name: "Ventes",
    icon: ShoppingCart,
    composeActionLabel: "Nouveau",
    sidebarLinks: [
      { title: "Tableau de Bord", icon: LayoutDashboard, href: "/dashboard" },
      { title: "Saisie Commande", icon: PenSquare, href: "/sales/new-order" },
      { title: "Journal Commandes", icon: BookOpen, href: "/sales/order-journal" },
      { title: "Commandes", icon: ShoppingCart, href: "/sales/orders" },
      { title: "Factures", icon: FileText, href: "/invoices" },
      { title: "Clients", icon: Users, href: "/customers" },
      { title: "Fournisseurs", icon: Truck, href: "/suppliers" },
      { title: "Produits", icon: Package, href: "/products" },
    ],
  },
  stock: {
    name: "Stock",
    icon: Warehouse,
    composeActionLabel: "Nouvel Article",
    sidebarLinks: [
      { title: "État des Stocks", icon: PackageSearch, href: "/stock/status" },
      { title: "Mouvements", icon: PackagePlus, href: "/stock/entries" },
      { title: "Transferts", icon: ArrowRightLeft, href: "/stock/transfer" },
      { title: "Transformations", icon: Replace, href: "/stock/transformation" },
      { title: "Journal Mouvements", icon: FileClock, href: "/stock/journal" },
      { title: "Inventaire", icon: BookOpen, href: "/stock/inventory" },
      { title: "Articles", icon: ShoppingCart, href: "/products" },
      { title: "Entrepôts", icon: Warehouse, href: "/stock/warehouses" },
    ],
  },
  comptabilite: {
    name: "Comptabilité",
    icon: Calculator,
    composeActionLabel: "Nouvelle Écriture",
    sidebarLinks: [
      { title: "Tableau de Bord", icon: LayoutDashboard, href: "/accounting/dashboard" },
      { title: "Écritures", icon: PenSquare, href: "/accounting/entries" },
      { title: "Plan Comptable", icon: BookOpen, href: "/accounting/accounts" },
      { title: "Journaux", icon: FileClock, href: "/accounting/journals" },
      { title: "Factures Comptables", icon: FileText, href: "/accounting/invoices" },
      { title: "Immobilisations", icon: HardDrive, href: "/accounting/fixed-assets" },
      { title: "Déclarations Fiscales", icon: FileCheck2, href: "/accounting/tax-declarations" },
      { title: "Exercices & Périodes", icon: CalendarCheck, href: "/accounting/fiscal-years" },
      { title: "Rapports Financiers", icon: FileBarChart, href: "/accounting/reports" },
      { title: "Audit Comptable", icon: History, href: "/accounting/audit" },
    ],
  },
  tresorerie: {
    name: "Trésorerie",
    icon: Landmark,
    composeActionLabel: "Nouveau Compte",
    sidebarLinks: [
      { title: "Comptes Bancaires", icon: Landmark, href: "/treasury/bank-accounts" },
      { title: "Relevés Bancaires", icon: FileText, href: "/treasury/statements" },
      { title: "Transactions", icon: ArrowRightLeft, href: "/treasury/transactions" },
      { title: "Rapprochements", icon: RefreshCw, href: "/treasury/reconciliations" },
      { title: "Chèques", icon: FileCheck2, href: "/treasury/checks" },
      { title: "Référentiel Bancaire", icon: Building2, href: "/treasury/banks" },
    ],
  },
  caisse: {
    name: "Caisse",
    icon: CreditCard,
    composeActionLabel: "Nouvelle Session",
    sidebarLinks: [
      { title: "Tableau de Bord", icon: LayoutDashboard, href: "/cashier/dashboard" },
      { title: "Sessions de Caisse", icon: CreditCard, href: "/cashier/sessions" },
      { title: "Factures Caisse", icon: Receipt, href: "/cashier/bills" },
      { title: "Mouvements", icon: ArrowRightLeft, href: "/cashier/movements" },
      { title: "Caisses & Caissiers", icon: Wallet, href: "/cashier/registers" },
      { title: "Rapports", icon: BarChart2, href: "/cashier/reports" },
    ],
  },
  rh: {
    name: "RH",
    icon: UserCheck,
    composeActionLabel: "Nouvel Employé",
    sidebarLinks: [
      { title: "Employés", icon: Users, href: "/hrm/employees" },
      { title: "Rôles & Droits", icon: ShieldCheck, href: "/hrm/roles" },
      { title: "Congés & Absences", icon: CalendarCheck, href: "/hrm/leaves" },
      { title: "Paie", icon: DollarSign, href: "/hrm/payroll" },
      { title: "Notes de Frais", icon: Receipt, href: "/hrm/expenses" },
      { title: "Ordres de Mission", icon: Briefcase, href: "/hrm/missions" },
      { title: "Formation", icon: BookOpen, href: "/hrm/training" },
      { title: "Recrutement", icon: UserPlus, href: "/hrm/recruitment" },
      { title: "KPI RH", icon: TrendingUp, href: "/hrm/kpi" },
    ],
  },
  ressources: {
    name: "Ressources",
    icon: Cpu,
    composeActionLabel: "Nouvelle Ressource",
    sidebarLinks: [
      { title: "Ressources", icon: Cpu, href: "/resources" },
      { title: "Actifs", icon: HardDrive, href: "/resources/assets" },
      { title: "Portefeuille Actifs", icon: Scale, href: "/resources/portfolio" },
      { title: "Espaces Physiques", icon: Building2, href: "/resources/spaces" },
    ],
  },
  documents: {
    name: "Documents",
    icon: FolderOpen,
    composeActionLabel: "Nouveau Document",
    sidebarLinks: [
      { title: "Hub Documentaire", icon: FolderOpen, href: "/documents" },
      { title: "Gouvernance", icon: ShieldCheck, href: "/documents/governance" },
      { title: "Points d'Intérêt", icon: Network, href: "/documents/poi" },
      { title: "Observabilité", icon: BarChart2, href: "/documents/observability" },
      { title: "Blockchain", icon: Banknote, href: "/documents/blockchain" },
    ],
  },
  personnel: {
    name: "Personnel",
    icon: UserCog,
    composeActionLabel: "Nouvel Utilisateur",
    sidebarLinks: [
      { title: "Utilisateurs", icon: Users, href: "/settings/users" },
      { title: "Profils & Droits", icon: ShieldCheck, href: "/settings/roles" },
      { title: "Piste d'audit", icon: History, href: "/settings/audits" },
    ],
  },
  parametres: {
    name: "Paramètres",
    icon: Settings,
    composeActionLabel: "Ajouter",
    sidebarLinks: [
      { title: "Société", icon: Settings, href: "/settings/company" },
      { title: "Exercices Fiscaux", icon: BookOpen, href: "/settings/fiscal-years" },
      { title: "Agences", icon: Building2, href: "/settings/agencies" },
      { title: "Acteurs Métier", icon: Briefcase, href: "/settings/business-actor" },
      { title: "Options Générales", icon: Settings, href: "/settings/general" },
    ],
  },
};
