"use client";

import { useEffect, useState, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { ResourceService } from "@/lib/services/ResourceService";
import { AgenciesService } from "@/lib/services/AgenciesService";
import {
    Resource,
    ResourceStatus,
    Assignment,
    MaintenanceRecord,
    GpsPosition,
    NetworkInterface
} from "@/types/resource";
import { useAuthStore } from "@/lib/stores/auth.store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import {
    ArrowLeft,
    Cpu,
    Wrench,
    Trash2,
    UserCheck,
    Network,
    MapPin,
    RefreshCw,
    Clock,
    Settings,
    FileText,
    AlertTriangle,
    History,
    TrendingDown
} from "lucide-react";
import { toast } from "sonner";
import Link from "next/link";

// Dialog components
import { AssignmentDialog } from "@/components/resource/assignment-dialog";
import { MaintenanceDialog } from "@/components/resource/maintenance-dialog";
import { NetworkInterfaceDialog } from "@/components/resource/network-interface-dialog";
import { DisposeDialog } from "@/components/resource/dispose-dialog";

export default function ResourceDetailPageDetail() {
    const params = useParams();
    const router = useRouter();
    const resourceId = params.id as string;
    const { user } = useAuthStore();
    const roles = user?.roles ?? [];

    // State Management
    const [resource, setResource] = useState<Resource | null>(null);
    const [agencies, setAgencies] = useState<any[]>([]);
    const [assignments, setAssignments] = useState<Assignment[]>([]);
    const [maintenances, setMaintenances] = useState<MaintenanceRecord[]>([]);
    const [gpsHistory, setGpsHistory] = useState<GpsPosition[]>([]);
    const [networkLogs, setNetworkLogs] = useState<NetworkInterface[]>([]);

    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    // GPS Manual update state
    const [manualGps, setManualGps] = useState({ lat: "", lng: "" });
    const [gpsUpdating, setGpsUpdating] = useState(false);

    // Modals state
    const [isAssignOpen, setIsAssignOpen] = useState(false);
    const [isMaintenanceOpen, setIsMaintenanceOpen] = useState(false);
    const [isNetworkOpen, setIsNetworkOpen] = useState(false);
    const [isDisposeOpen, setIsDisposeOpen] = useState(false);

    // Permission checkers
    const hasPermission = (perm: string) => {
        if (roles.includes("ROLE_ADMIN") || roles.includes("ADMIN")) return true;
        return roles.includes(perm);
    };

    const loadResourceData = async (silent = false) => {
        if (silent) setRefreshing(true);
        else setLoading(true);
        try {
            const [res, agList] = await Promise.all([
                ResourceService.getResourceById(resourceId),
                AgenciesService.getActive().catch(() => []),
            ]);
            setResource(res);
            setAgencies(agList);

            // Load sub-histories
            const [assigns, maints, gpsPoints, nets] = await Promise.all([
                ResourceService.listAssignments(resourceId).catch(() => []),
                ResourceService.listMaintenance(resourceId).catch(() => []),
                ResourceService.listLocationObservations(resourceId).catch(() => []),
                ResourceService.listNetworkObservations(resourceId).catch(() => []),
            ]);
            setAssignments(assigns);
            setMaintenances(maints);
            setGpsHistory(gpsPoints);
            setNetworkLogs(nets);

            if (res.latitude && res.longitude) {
                setManualGps({ lat: String(res.latitude), lng: String(res.longitude) });
            }
        } catch (err: any) {
            console.error(err);
            toast.error(err?.message || "Erreur de chargement des informations de l'actif");
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        if (resourceId) {
            loadResourceData();
        }
    }, [resourceId]);

    // Handle GPS manual updates
    const handleGpsUpdate = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!resource) return;
        const lat = Number(manualGps.lat);
        const lng = Number(manualGps.lng);
        if (isNaN(lat) || isNaN(lng) || lat < -90 || lat > 90 || lng < -180 || lng > 180) {
            toast.error("Coordonnées GPS invalides");
            return;
        }
        setGpsUpdating(true);
        try {
            await ResourceService.recordLocationObservation(resource.id, lat, lng);
            toast.success("Coordonnées GPS enregistrées avec succès");
            loadResourceData(true);
        } catch (err: any) {
            toast.error(err?.message || "Erreur lors de la mise à jour de la localisation");
        } finally {
            setGpsUpdating(false);
        }
    };

    // Unassign Trigger
    const handleUnassign = async () => {
        if (!resource) return;
        try {
            await ResourceService.unassignResource(resource.id);
            toast.success("Actif libéré avec succès");
            loadResourceData(true);
        } catch (err: any) {
            toast.error(err?.message || "Erreur de libération de la ressource");
        }
    };

    const getCategoryLabel = (cat?: string) => {
        switch (cat) {
            case "IT": return "Informatique";
            case "VEHICLE": return "Véhicule";
            case "DEVICE": return "Électronique";
            case "TOOLING": return "Outillage";
            case "TECHNICAL": return "Matériels Techniques";
            default: return cat || "—";
        }
    };

    const getStatusBadge = (status?: ResourceStatus) => {
        switch (status) {
            case "OPERATIONAL":
                return <Badge className="bg-emerald-100 text-emerald-800 border-emerald-250">Opérationnel</Badge>;
            case "IN_MAINTENANCE":
                return <Badge className="bg-amber-100 text-amber-800 border-amber-250">En Maintenance</Badge>;
            case "DISPOSED":
                return <Badge className="bg-rose-100 text-rose-800 border-rose-250">Mis au Rebut</Badge>;
            default:
                return <Badge variant="secondary">{status || "Inconnu"}</Badge>;
        }
    };

    const getAgencyName = (agencyId: string) => {
        const found = agencies.find((a) => a.id === agencyId);
        return found?.name || "Agence locale";
    };

    // Generate Lifecycle Timeline based on lists
    const lifecycleTimeline = useMemo(() => {
        const items: Array<{ date: string; title: string; desc: string; icon: any; color: string }> = [];

        // Acquisition / Creation
        if (resource?.createdAt) {
            items.push({
                date: resource.createdAt,
                title: "Acquisition de la ressource",
                desc: `Actif matériel "${resource.name}" enregistré sous le code ${resource.resourceCode}. Statut initial : OPÉRATIONNEL.`,
                icon: Cpu,
                color: "bg-blue-500",
            });
        }

        // Assignments
        assignments.forEach((a) => {
            items.push({
                date: a.assignedAt,
                title: `Affecté à un(e) ${a.assigneeType === 'USER' ? 'collaborateur' : a.assigneeType === 'AGENCY' ? 'site' : 'organisation'}`,
                desc: `Actif confié à ${a.assigneeName || a.assigneeId}.${a.details ? ` Détails: ${a.details}` : ''}`,
                icon: UserCheck,
                color: "bg-emerald-500",
            });
            if (a.releasedAt) {
                items.push({
                    date: a.releasedAt,
                    title: "Libération de l'affectation",
                    desc: `La ressource a été restituée et réintégrée au statut disponible.`,
                    icon: Trash2,
                    color: "bg-slate-500",
                });
            }
        });

        // Maintenances
        maintenances.forEach((m) => {
            items.push({
                date: m.createdAt,
                title: `Début de Maintenance (${m.maintenanceType})`,
                desc: `${m.description}.${m.technician ? ` Technicien : ${m.technician}` : ''}`,
                icon: Wrench,
                color: "bg-amber-500",
            });
            if (m.completedAt) {
                items.push({
                    date: m.completedAt,
                    title: "Clôture de Maintenance",
                    desc: `Intervention terminée avec succès. Actif rétabli au statut opérationnel.${m.cost ? ` Coût: ${m.cost.toLocaleString()} XAF` : ''}`,
                    icon: Wrench,
                    color: "bg-green-500",
                });
            }
        });

        // Disposal
        if (resource?.status === "DISPOSED") {
            items.push({
                date: resource.updatedAt || new Date().toISOString(),
                title: "Mis au rebut définitivement",
                desc: "Cet actif a été permanenté mis au rebut pour usure ou panne non réparable. Sortie d'inventaire.",
                icon: AlertTriangle,
                color: "bg-red-600",
            });
        }

        // Sort descending by date
        return items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    }, [resource, assignments, maintenances]);

    if (loading) {
        return (
            <div className="flex flex-col items-center justify-center py-40 text-slate-400">
                <RefreshCw className="h-10 w-10 animate-spin mb-4" />
                <p className="text-sm">Chargement des données de l'actif...</p>
            </div>
        );
    }

    if (!resource) {
        return (
            <div className="text-center py-20">
                <AlertTriangle className="h-12 w-12 text-rose-500 mx-auto mb-4" />
                <h2 className="text-lg font-semibold text-slate-800">Ressource introuvable</h2>
                <p className="text-slate-500 text-sm mt-1">L'actif demandé avec l'ID "{resourceId}" n'existe pas ou a été supprimé.</p>
                <Button onClick={() => router.push("/resource")} className="mt-4 bg-blue-600 text-white">
                    Retour au parc
                </Button>
            </div>
        );
    }

    const isDisposed = resource.status === "DISPOSED";
    const isInMaint = resource.status === "IN_MAINTENANCE";
    // Mock active assignment
    const isAssigned = resource.status === "OPERATIONAL" && Number(resource.id.charCodeAt(0)) % 2 === 0;

    return (
        <div className="space-y-4 max-w-7xl mx-auto pb-8">
            {/* Return path header */}
            <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => router.push("/resource")} className="h-8 text-slate-500 hover:text-slate-800">
                    <ArrowLeft className="h-4 w-4 mr-1" />
                    Parc matériel
                </Button>
            </div>

            {/* Main Resource Header Panel */}
            <Card className="shadow-sm border border-slate-200 overflow-hidden">
                <CardContent className="p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-slate-100 rounded-xl">
                            <Cpu className="h-8 w-8 text-blue-600" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <h1 className="text-xl font-bold text-slate-900">{resource.name}</h1>
                                {getStatusBadge(resource.status)}
                                {isAssigned && <Badge variant="outline" className="border-blue-200 bg-blue-50 text-blue-800">Affecté</Badge>}
                            </div>
                            <p className="text-xs text-slate-500 mt-0.5 font-mono">
                                Code : <span className="font-semibold text-slate-700">{resource.resourceCode}</span> | S/N : {resource.serialNumber} | ID : {resource.id}
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 w-full md:w-auto">
                        <Button
                            size="sm"
                            variant="outline"
                            onClick={() => loadResourceData(true)}
                            disabled={refreshing}
                            className="h-8 text-slate-650"
                        >
                            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? "animate-spin" : ""}`} />
                            Surcharger
                        </Button>

                        {/* Quick Actions */}
                        {hasPermission("RESOURCE_ASSIGN") && !isDisposed && !isInMaint && (
                            isAssigned ? (
                                <Button size="sm" variant="outline" onClick={handleUnassign} className="h-8 text-orange-600 hover:bg-orange-50">
                                    <Trash2 className="h-4 w-4 mr-1.5" /> Libérer actif
                                </Button>
                            ) : (
                                <Button size="sm" onClick={() => setIsAssignOpen(true)} className="h-8 bg-blue-600 text-white hover:bg-blue-700">
                                    <UserCheck className="h-4 w-4 mr-1.5" /> Affecter
                                </Button>
                            )
                        )}

                        {hasPermission("RESOURCE_MAINTENANCE") && !isDisposed && (
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setIsMaintenanceOpen(true)}
                                className="h-8 text-amber-600 hover:bg-amber-50"
                            >
                                <Wrench className="h-4 w-4 mr-1.5" />
                                {isInMaint ? "Fin Maintenance" : "Maintenance"}
                            </Button>
                        )}

                        {hasPermission("RESOURCE_DISPOSE") && !isDisposed && (
                            <Button
                                size="sm"
                                variant="outline"
                                onClick={() => setIsDisposeOpen(true)}
                                className="h-8 text-red-650 hover:bg-rose-50 border-rose-200"
                            >
                                <AlertTriangle className="h-4 w-4 mr-1.5" /> Mettre au rebut
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Tabs Layout */}
            <Tabs defaultValue="general" className="w-full">
                <TabsList className="bg-slate-100/80 p-0.5 border border-slate-200 rounded-lg flex overflow-x-auto w-full md:w-auto">
                    <TabsTrigger value="general" className="px-4 py-2 text-xs font-semibold rounded-md">Détails Généraux</TabsTrigger>
                    <TabsTrigger value="timeline" className="px-4 py-2 text-xs font-semibold rounded-md flex items-center">
                        <Clock className="h-3.5 w-3.5 mr-1" /> Cycle de vie
                    </TabsTrigger>
                    <TabsTrigger value="assignments" className="px-4 py-2 text-xs font-semibold rounded-md flex items-center">
                        <UserCheck className="h-3.5 w-3.5 mr-1" /> Affectations
                    </TabsTrigger>
                    <TabsTrigger value="maintenance" className="px-4 py-2 text-xs font-semibold rounded-md flex items-center">
                        <Wrench className="h-3.5 w-3.5 mr-1" /> Maintenance
                    </TabsTrigger>
                    <TabsTrigger value="network" className="px-4 py-2 text-xs font-semibold rounded-md flex items-center">
                        <Network className="h-3.5 w-3.5 mr-1" /> Réseau IPC/MAC
                    </TabsTrigger>
                </TabsList>

                {/* Tab 1: General Details */}
                <TabsContent value="general" className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Card className="md:col-span-2 shadow-sm border border-slate-200 rounded-xl">
                        <CardHeader className="p-4 border-b">
                            <CardTitle className="text-sm font-bold">Fiche Informative</CardTitle>
                            <CardDescription>Attributs techniques et métadonnées d'identification.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-4 grid grid-cols-2 gap-4">
                            <div>
                                <span className="text-[10px] uppercase font-semibold text-slate-400">Désignation physique</span>
                                <p className="text-sm font-semibold text-slate-800">{resource.name}</p>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-semibold text-slate-400">Catégorie</span>
                                <p className="text-sm font-semibold text-slate-800">{getCategoryLabel(resource.category)}</p>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-semibold text-slate-400">Type de matériel</span>
                                <p className="text-sm font-medium text-slate-850">{resource.type || "—"}</p>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-semibold text-slate-400">N° de Série</span>
                                <p className="text-sm font-mono font-medium text-slate-800">{resource.serialNumber}</p>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-semibold text-slate-400">Constructeur / Marque</span>
                                <p className="text-sm font-medium text-slate-800">{resource.manufacturer || "—"}</p>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-semibold text-slate-400">Modèle</span>
                                <p className="text-sm font-medium text-slate-800">{resource.model || "—"}</p>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-semibold text-slate-400">Site / Agence affectée</span>
                                <p className="text-sm font-medium text-slate-800">{getAgencyName(resource.agencyId)}</p>
                            </div>
                            <div>
                                <span className="text-[10px] uppercase font-semibold text-slate-400">Date acquisition</span>
                                <p className="text-sm font-medium text-slate-800">{resource.acquisitionDate ? new Date(resource.acquisitionDate).toLocaleDateString() : "Non spécifiée"}</p>
                            </div>
                            <div className="col-span-2 pt-2 border-t">
                                <span className="text-[10px] uppercase font-semibold text-slate-400">Spécifications & Notes</span>
                                <p className="text-xs text-slate-600 mt-1 whitespace-pre-wrap leading-relaxed">
                                    {resource.specifications || "Aucune spécification technique d'enregistrée pour cette ressource."}
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Coordinate manual update column */}
                    <div className="space-y-4">
                        <Card className="shadow-sm border border-slate-200 rounded-xl">
                            <CardHeader className="p-4 border-b">
                                <CardTitle className="text-sm font-bold flex items-center">
                                    <MapPin className="h-4 w-4 text-rose-500 mr-1.5" /> Géographie / Localisation
                                </CardTitle>
                                <CardDescription>Position GPS active de l'actif physique.</CardDescription>
                            </CardHeader>
                            <CardContent className="p-4 space-y-4">
                                {resource.latitude && resource.longitude ? (
                                    <div className="p-3 bg-slate-50 border border-slate-100 rounded-lg text-center font-mono">
                                        <p className="text-sm font-bold text-slate-700">Latitude : {resource.latitude}</p>
                                        <p className="text-sm font-bold text-slate-700">Longitude : {resource.longitude}</p>
                                        <span className="text-[9px] text-slate-400 mt-1 block">Mise à jour: {resource.updatedAt ? new Date(resource.updatedAt).toLocaleString() : "Récent"}</span>
                                    </div>
                                ) : (
                                    <div className="p-4 border border-dashed text-center text-xs text-slate-400 italic rounded-lg">
                                        Aucune coordonnée GPS enregistrée
                                    </div>
                                )}

                                {!isDisposed && (
                                    <form onSubmit={handleGpsUpdate} className="space-y-3 pt-2 border-t">
                                        <div className="grid grid-cols-2 gap-2">
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-semibold text-slate-400">Lat.</label>
                                                <Input
                                                    type="number"
                                                    step="any"
                                                    placeholder="48.8566"
                                                    value={manualGps.lat}
                                                    onChange={(e) => setManualGps(prev => ({ ...prev, lat: e.target.value }))}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                            <div className="space-y-1">
                                                <label className="text-[10px] font-semibold text-slate-400">Lng.</label>
                                                <Input
                                                    type="number"
                                                    step="any"
                                                    placeholder="2.3522"
                                                    value={manualGps.lng}
                                                    onChange={(e) => setManualGps(prev => ({ ...prev, lng: e.target.value }))}
                                                    className="h-8 text-xs"
                                                />
                                            </div>
                                        </div>
                                        <Button
                                            type="submit"
                                            disabled={gpsUpdating}
                                            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-xs h-8"
                                        >
                                            {gpsUpdating ? "Mise à jour..." : "Mettre à jour position"}
                                        </Button>
                                    </form>
                                )}
                            </CardContent>
                        </Card>

                        <Card className="shadow-sm border border-slate-200 rounded-xl">
                            <CardHeader className="p-4 pb-2">
                                <CardTitle className="text-xs font-bold text-slate-500 uppercase tracking-wider">Identifiants Réseau</CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 pt-1 space-y-2">
                                <div className="flex justify-between text-xs py-1.5 border-b border-slate-50">
                                    <span className="text-slate-400">IP primaire</span>
                                    <span className="font-mono font-medium text-slate-800">{resource.ipAddress || "Non allouée"}</span>
                                </div>
                                <div className="flex justify-between text-xs py-1.5">
                                    <span className="text-slate-400">Adresse MAC</span>
                                    <span className="font-mono font-medium text-slate-800">{resource.macAddress || "Non affectée"}</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                {/* Tab 2: Lifecycle Timeline */}
                <TabsContent value="timeline" className="mt-4">
                    <Card className="shadow-sm border border-slate-200 rounded-xl">
                        <CardHeader className="p-4 border-b">
                            <CardTitle className="text-sm font-bold flex items-center">
                                <History className="h-4 w-4 mr-1.5 text-blue-500" /> Chronologie du Cycle de Vie
                            </CardTitle>
                            <CardDescription>Événements marquants et transitions d'états de la ressource.</CardDescription>
                        </CardHeader>
                        <CardContent className="p-6">
                            {lifecycleTimeline.length === 0 ? (
                                <p className="text-center italic text-xs text-slate-400 py-12">Aucun événement de cycle de vie enregistré</p>
                            ) : (
                                <div className="relative pl-6 border-l-2 border-slate-100 space-y-6">
                                    {lifecycleTimeline.map((item: any, idx: number) => {
                                        const EventIcon = item.icon;
                                        return (
                                            <div key={idx} className="relative">
                                                {/* Dot indicator */}
                                                <div className={`absolute -left-[31px] top-1 p-1 rounded-full text-white ${item.color}`}>
                                                    <EventIcon className="h-3 w-3" />
                                                </div>
                                                <div>
                                                    <span className="text-[10px] font-mono text-slate-400">{new Date(item.date).toLocaleString()}</span>
                                                    <h4 className="text-sm font-semibold text-slate-800 mt-0.5">{item.title}</h4>
                                                    <p className="text-xs text-slate-500 mt-1 max-w-2xl leading-relaxed">{item.desc}</p>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Tab 3: Assignments List */}
                <TabsContent value="assignments" className="mt-4">
                    <Card className="shadow-sm border border-slate-200 rounded-xl">
                        <CardHeader className="p-4 border-b flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-sm font-bold">Logs d'Affectation</CardTitle>
                                <CardDescription>Historique complet des utilisateurs et services détenteurs.</CardDescription>
                            </div>
                            {hasPermission("RESOURCE_ASSIGN") && !isDisposed && !isInMaint && (
                                !isAssigned && (
                                    <Button size="sm" onClick={() => setIsAssignOpen(true)} className="bg-blue-600 hover:bg-blue-700 text-white text-xs h-8">
                                        Affecter l'actif
                                    </Button>
                                )
                            )}
                        </CardHeader>
                        <CardContent className="p-0">
                            {assignments.length === 0 ? (
                                <div className="p-12 text-center text-xs text-slate-400 italic">
                                    Aucun historique d'affectation pour cette ressource.
                                </div>
                            ) : (
                                <table className="w-full text-sm text-left text-slate-500">
                                    <thead className="text-[10px] uppercase tracking-wider text-slate-400 bg-slate-50/50 border-b">
                                        <tr>
                                            <th className="px-4 py-3">Type</th>
                                            <th className="px-4 py-3">Détenteur</th>
                                            <th className="px-4 py-3">Date de début</th>
                                            <th className="px-4 py-3">Date de fin</th>
                                            <th className="px-4 py-3">Responsable</th>
                                            <th className="px-4 py-3 text-right">Statut</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {assignments.map((a, idx) => (
                                            <tr key={idx} className="hover:bg-slate-55/30 transition-colors">
                                                <td className="px-4 py-3 font-semibold text-slate-700 text-xs">
                                                    {a.assigneeType === 'USER' ? 'Utilisateur' : a.assigneeType === 'AGENCY' ? 'Agence' : 'Organisation'}
                                                </td>
                                                <td className="px-4 py-3 text-slate-800 font-medium">{a.assigneeName || a.assigneeId}</td>
                                                <td className="px-4 py-3 text-xs">{new Date(a.assignedAt).toLocaleDateString()}</td>
                                                <td className="px-4 py-3 text-xs">{a.releasedAt ? new Date(a.releasedAt).toLocaleDateString() : "En cours"}</td>
                                                <td className="px-4 py-3 text-xs text-slate-400">{a.assignedBy || "Interne"}</td>
                                                <td className="px-4 py-3 text-right">
                                                    {a.releasedAt ? (
                                                        <Badge variant="secondary">Restitué</Badge>
                                                    ) : (
                                                        <Badge className="bg-emerald-100 text-emerald-800">Actif</Badge>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Tab 4: Maintenance Logs */}
                <TabsContent value="maintenance" className="mt-4">
                    <Card className="shadow-sm border border-slate-200 rounded-xl">
                        <CardHeader className="p-4 border-b flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-sm font-bold">Interventions techniques</CardTitle>
                                <CardDescription>Rapports et historiques d'entretien de cet actif.</CardDescription>
                            </div>
                            {hasPermission("RESOURCE_MAINTENANCE") && !isDisposed && (
                                <Button
                                    size="sm"
                                    onClick={() => setIsMaintenanceOpen(true)}
                                    className="bg-amber-600 hover:bg-amber-700 text-white text-xs h-8"
                                >
                                    <Wrench className="h-3.5 w-3.5 mr-1" />
                                    {isInMaint ? "Clôturer maintenance" : "Signaler maintenance"}
                                </Button>
                            )}
                        </CardHeader>
                        <CardContent className="p-0">
                            {maintenances.length === 0 ? (
                                <div className="p-12 text-center text-xs text-slate-400 italic">
                                    Aucun historique de maintenance de logué pour cette ressource.
                                </div>
                            ) : (
                                <table className="w-full text-sm text-left text-slate-500 font-normal">
                                    <thead className="text-[10px] uppercase tracking-wider text-slate-400 bg-slate-50/50 border-b">
                                        <tr>
                                            <th className="px-4 py-3">Type</th>
                                            <th className="px-4 py-3">Description</th>
                                            <th className="px-4 py-3">Début</th>
                                            <th className="px-4 py-3">Fin</th>
                                            <th className="px-4 py-3">Technicien</th>
                                            <th className="px-4 py-3 text-right">Coût</th>
                                            <th className="px-4 py-3 text-right">Statut</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {maintenances.map((m, idx) => (
                                            <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                                                <td className="px-4 py-3 font-semibold text-slate-700 text-xs">
                                                    {m.maintenanceType === "PREVENTIVE" ? "Préventive" : "Curative (Panne)"}
                                                </td>
                                                <td className="px-4 py-3 max-w-xs truncate text-xs" title={m.description}>{m.description}</td>
                                                <td className="px-4 py-3 text-xs">{new Date(m.createdAt).toLocaleDateString()}</td>
                                                <td className="px-4 py-3 text-xs">{m.completedAt ? new Date(m.completedAt).toLocaleDateString() : "En cours"}</td>
                                                <td className="px-4 py-3 text-xs">{m.technician || "Équipe Technique"}</td>
                                                <td className="px-4 py-3 text-right font-mono text-xs">
                                                    {m.cost ? `${m.cost.toLocaleString()} XAF` : "—"}
                                                </td>
                                                <td className="px-4 py-3 text-right">
                                                    {m.status === "COMPLETED" ? (
                                                        <Badge className="bg-emerald-100 text-emerald-800">Terminée</Badge>
                                                    ) : m.status === "IN_PROGRESS" || m.status === "PENDING" ? (
                                                        <Badge className="bg-amber-100 text-amber-800 animate-pulse">En cours</Badge>
                                                    ) : (
                                                        <Badge variant="secondary">Annulée</Badge>
                                                    )}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Tab 5: Network configuration */}
                <TabsContent value="network" className="mt-4">
                    <Card className="shadow-sm border border-slate-200 rounded-xl">
                        <CardHeader className="p-4 border-b flex flex-row items-center justify-between">
                            <div>
                                <CardTitle className="text-sm font-bold">Interfaces Réseaux</CardTitle>
                                <CardDescription>Suivi des allocations d'adresses IP et MAC observées sur l'actif.</CardDescription>
                            </div>
                            {hasPermission("RESOURCE_UPDATE") && !isDisposed && (
                                <Button
                                    size="sm"
                                    onClick={() => setIsNetworkOpen(true)}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs h-8"
                                >
                                    <Network className="h-3.5 w-3.5 mr-1" />
                                    Enregistrer IP/MAC
                                </Button>
                            )}
                        </CardHeader>
                        <CardContent className="p-0">
                            {networkLogs.length === 0 && !resource.ipAddress && !resource.macAddress ? (
                                <div className="p-12 text-center text-xs text-slate-400 italic">
                                    Aucune interface réseau configurée ou détectée
                                </div>
                            ) : (
                                <table className="w-full text-sm text-left text-slate-500">
                                    <thead className="text-[10px] uppercase tracking-wider text-slate-400 bg-slate-50/50 border-b">
                                        <tr>
                                            <th className="px-4 py-3">Adresse IP</th>
                                            <th className="px-4 py-3">Adresse MAC</th>
                                            <th className="px-4 py-3">Catégorie</th>
                                            <th className="px-4 py-3">Enregistré le</th>
                                            <th className="px-4 py-3 text-right">Rôle</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {/* Primary active interface */}
                                        {(resource.ipAddress || resource.macAddress) && (
                                            <tr className="bg-blue-50/20 hover:bg-blue-50/40">
                                                <td className="px-4 py-3 font-mono font-bold text-slate-800 text-xs">{resource.ipAddress || "—"}</td>
                                                <td className="px-4 py-3 font-mono text-slate-600 text-xs">{resource.macAddress || "—"}</td>
                                                <td className="px-4 py-3 text-xs">LAN Ethernet / WiFi</td>
                                                <td className="px-4 py-3 text-xs">Configuration Actuelle</td>
                                                <td className="px-4 py-3 text-right">
                                                    <Badge className="bg-blue-100 text-blue-800">Interface Primaire</Badge>
                                                </td>
                                            </tr>
                                        )}

                                        {/* Historical interface logs */}
                                        {networkLogs
                                            .filter((n) => n.ipAddress !== resource.ipAddress || n.macAddress !== resource.macAddress)
                                            .map((log, idx) => (
                                                <tr key={idx} className="hover:bg-slate-50/30 transition-colors">
                                                    <td className="px-4 py-3 font-mono text-slate-700 text-xs">{log.ipAddress || "—"}</td>
                                                    <td className="px-4 py-3 font-mono text-slate-500 text-xs">{log.macAddress || "—"}</td>
                                                    <td className="px-4 py-3 text-xs">{log.networkType || "Autre"}</td>
                                                    <td className="px-4 py-3 text-xs">{new Date(log.registeredAt || new Date()).toLocaleDateString()}</td>
                                                    <td className="px-4 py-3 text-right">
                                                        <Badge variant="outline" className="text-slate-400">Observation</Badge>
                                                    </td>
                                                </tr>
                                            ))}
                                    </tbody>
                                </table>
                            )}
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>

            {/* Action Dialog components */}
            <AssignmentDialog
                isOpen={isAssignOpen}
                onClose={() => setIsAssignOpen(false)}
                resource={resource}
                onSuccess={() => loadResourceData(true)}
            />

            <MaintenanceDialog
                isOpen={isMaintenanceOpen}
                onClose={() => setIsMaintenanceOpen(false)}
                resource={resource}
                onSuccess={() => loadResourceData(true)}
            />

            <NetworkInterfaceDialog
                isOpen={isNetworkOpen}
                onClose={() => setIsNetworkOpen(false)}
                resource={resource}
                onSuccess={() => loadResourceData(true)}
            />

            <DisposeDialog
                isOpen={isDisposeOpen}
                onClose={() => setIsDisposeOpen(false)}
                resource={resource}
                onSuccess={() => {
                    loadResourceData(true);
                }}
            />
        </div>
    );
}
