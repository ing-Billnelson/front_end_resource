"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AgenciesService } from "@/lib/services/AgenciesService";
import { ResourceService } from "@/lib/services/ResourceService";
import { Resource } from "@/types/resource";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    resource?: Resource | null;
    onSuccess: () => void;
}

const formSchema = z.object({
    resourceCode: z.string().min(3, "Le code inventaire est requis (3 car. min)"),
    name: z.string().min(2, "Le nom est requis (2 car. min)"),
    category: z.string().min(1, "La catégorie est requise"),
    type: z.string().min(1, "Le type est requis"),
    serialNumber: z.string().min(2, "Le numéro de série est requis"),
    agencyId: z.string().min(1, "L'agence est requise"),
    latitude: z.preprocess((val) => (val === "" ? undefined : Number(val)), z.number().min(-90).max(90).optional()),
    longitude: z.preprocess((val) => (val === "" ? undefined : Number(val)), z.number().min(-180).max(180).optional()),
    ipAddress: z.string().optional(),
    macAddress: z.string().optional(),
    model: z.string().optional(),
    manufacturer: z.string().optional(),
    specifications: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

const CATEGORIES = [
    { value: "IT", label: "Équipements Informatiques" },
    { value: "VEHICLE", label: "Véhicules" },
    { value: "DEVICE", label: "Dispositifs Électroniques" },
    { value: "TOOLING", label: "Outillage" },
    { value: "TECHNICAL", label: "Matériels Techniques" },
];

export function ResourceForm({ isOpen, onClose, resource, onSuccess }: Props) {
    const [agencies, setAgencies] = useState<any[]>([]);
    const [loadingAgencies, setLoadingAgencies] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const form = useForm<any>({
        resolver: zodResolver(formSchema) as any,
        defaultValues: {
            resourceCode: "",
            name: "",
            category: "IT",
            type: "",
            serialNumber: "",
            agencyId: "",
            latitude: undefined,
            longitude: undefined,
            ipAddress: "",
            macAddress: "",
            model: "",
            manufacturer: "",
            specifications: "",
        },
    });

    useEffect(() => {
        async function loadAgencies() {
            setLoadingAgencies(true);
            try {
                const list = await AgenciesService.getActive();
                setAgencies(list);
            } catch (err) {
                console.error("Erreur chargement agences:", err);
            } finally {
                setLoadingAgencies(false);
            }
        }
        if (isOpen) {
            loadAgencies();
        }
    }, [isOpen]);

    useEffect(() => {
        if (resource) {
            form.reset({
                resourceCode: resource.resourceCode || "",
                name: resource.name || "",
                category: resource.category || "IT",
                type: resource.type || "",
                serialNumber: resource.serialNumber || "",
                agencyId: resource.agencyId || "",
                latitude: resource.latitude || undefined,
                longitude: resource.longitude || undefined,
                ipAddress: resource.ipAddress || "",
                macAddress: resource.macAddress || "",
                model: resource.model || "",
                manufacturer: resource.manufacturer || "",
                specifications: resource.specifications || "",
            });
        } else {
            form.reset({
                resourceCode: `INV-${Math.floor(100000 + Math.random() * 900000)}`,
                name: "",
                category: "IT",
                type: "",
                serialNumber: "",
                agencyId: "",
                latitude: undefined,
                longitude: undefined,
                ipAddress: "",
                macAddress: "",
                model: "",
                manufacturer: "",
                specifications: "",
            });
        }
    }, [resource, form, isOpen]);

    const onSubmit = async (values: any) => {
        setSubmitting(true);
        try {
            if (resource) {
                // Mock update endpoints since backend doesn't support full PUT.
                // We will call individual update observation methods if appropriate.
                if (values.ipAddress !== resource.ipAddress || values.macAddress !== resource.macAddress) {
                    await ResourceService.recordNetworkObservation(resource.id, {
                        ipAddress: values.ipAddress,
                        macAddress: values.macAddress,
                    });
                }
                if (values.latitude !== resource.latitude || values.longitude !== resource.longitude) {
                    if (values.latitude !== undefined && values.longitude !== undefined) {
                        await ResourceService.recordLocationObservation(resource.id, values.latitude, values.longitude);
                    }
                }
                await ResourceService.updateResource(resource.id, values as Partial<Resource>);
                toast.success("Ressource mise à jour avec succès");
            } else {
                await ResourceService.createResource({
                    resourceCode: values.resourceCode,
                    name: values.name,
                    category: values.category,
                    type: values.type,
                    serialNumber: values.serialNumber,
                    agencyId: values.agencyId,
                    latitude: values.latitude,
                    longitude: values.longitude,
                    ipAddress: values.ipAddress || undefined,
                    macAddress: values.macAddress || undefined,
                });
                toast.success("Ressource enregistrée avec succès");
            }
            onSuccess();
            onClose();
        } catch (e: any) {
            console.error(e);
            toast.error(e?.message || "Une erreur est survenue lors de l'enregistrement");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
            <DialogContent className="sm:max-w-[600px] max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                    <DialogTitle>{resource ? "Modifier la ressource" : "Enregistrer une ressource"}</DialogTitle>
                    <DialogDescription>
                        {resource
                            ? "Modifiez ci-dessous les informations de l'actif existant."
                            : "Ajoutez un nouvel actif physique au parc matériel de l'organisation."}
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                            <FormField
                                control={form.control}
                                name="name"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Nom / Désignation <span className="text-red-500">*</span></FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: Laptop Dell XPS 15" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="resourceCode"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Code Inventaire <span className="text-red-500">*</span></FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: INV-00109" {...field} disabled={!!resource} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            <FormField
                                control={form.control}
                                name="category"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Catégorie <span className="text-red-500">*</span></FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Catégorie" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {CATEGORIES.map((c) => (
                                                    <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="type"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Type <span className="text-red-500">*</span></FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: Ordinateur portable" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="serialNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>N° de Série <span className="text-red-500">*</span></FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: CN-0918-XYZ" {...field} />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <FormField
                                control={form.control}
                                name="agencyId"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Affectation Site / Agence <span className="text-red-500">*</span></FormLabel>
                                        <Select onValueChange={field.onChange} value={field.value}>
                                            <FormControl>
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Choisir une agence" />
                                                </SelectTrigger>
                                            </FormControl>
                                            <SelectContent>
                                                {loadingAgencies ? (
                                                    <SelectItem value="_loading" disabled>Chargement des agences...</SelectItem>
                                                ) : agencies.length === 0 ? (
                                                    <SelectItem value="_empty" disabled>Aucune agence active</SelectItem>
                                                ) : (
                                                    agencies.map((a) => (
                                                        <SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>
                                                    ))
                                                )}
                                            </SelectContent>
                                        </Select>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="manufacturer"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Fabricant / Constructeur</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: Dell" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                            <FormField
                                control={form.control}
                                name="model"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Modèle / Version</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: XPS 15 9520" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="ipAddress"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Adresse IP</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: 192.168.1.50" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                            <FormField
                                control={form.control}
                                name="macAddress"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Adresse MAC</FormLabel>
                                        <FormControl>
                                            <Input placeholder="Ex: 00:1A:2B:3C:4D:5E" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="latitude"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Latitude GPS</FormLabel>
                                        <FormControl>
                                            <Input type="number" step="any" placeholder="Ex: 48.8566" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="longitude"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Longitude GPS</FormLabel>
                                        <FormControl>
                                            <Input type="number" step="any" placeholder="Ex: 2.3522" {...field} />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                        </div>

                        <FormField
                            control={form.control}
                            name="specifications"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Spécifications techniques / Notes</FormLabel>
                                    <FormControl>
                                        <Textarea placeholder="Ajouter des notes, spécifications techniques..." {...field} />
                                    </FormControl>
                                </FormItem>
                            )}
                        />

                        <DialogFooter className="pt-4 border-t">
                            <Button type="button" variant="outline" onClick={onClose} disabled={submitting}>
                                Annuler
                            </Button>
                            <Button type="submit" disabled={submitting} className="bg-blue-600 hover:bg-blue-700 text-white">
                                {submitting ? (
                                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Enregistrement...</>
                                ) : (
                                    resource ? "Sauvegarder" : "Créer l'actif"
                                )}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
