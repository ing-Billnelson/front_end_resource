"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ResourceService } from "@/lib/services/ResourceService";
import { Resource } from "@/types/resource";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    resource: Resource | null;
    onSuccess: () => void;
}

const schema = z.object({
    maintenanceType: z.enum(["PREVENTIVE", "CURATIVE"]),
    description: z.string().min(5, "La description doit contenir 5 caractères minimum"),
    actionType: z.enum(["START", "FINISH"]), // START = IN_PROGRESS, FINISH = COMPLETED
});

type FormValues = z.infer<typeof schema>;

export function MaintenanceDialog({ isOpen, onClose, resource, onSuccess }: Props) {
    const [submitting, setSubmitting] = useState(false);

    const form = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            maintenanceType: "PREVENTIVE",
            description: "",
            actionType: resource?.status === "IN_MAINTENANCE" ? "FINISH" : "START",
        },
    });

    const onSubmit = async (values: FormValues) => {
        if (!resource) return;
        setSubmitting(true);
        try {
            if (values.actionType === "START") {
                await ResourceService.startMaintenance(resource.id, {
                    maintenanceType: values.maintenanceType,
                    description: values.description,
                });
                toast.success("Ressource mise en maintenance");
            } else {
                await ResourceService.finishMaintenance(resource.id, {
                    maintenanceType: values.maintenanceType,
                    description: values.description,
                });
                toast.success("Maintenance terminée, ressource opérationnelle");
            }
            onSuccess();
            onClose();
        } catch (e: any) {
            console.error(e);
            toast.error(e?.message || "Erreur de l'enregistrement de la maintenance");
        } finally {
            setSubmitting(false);
        }
    };

    const isAlreadyInMaintenance = resource?.status === "IN_MAINTENANCE";

    return (
        <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>
                        {isAlreadyInMaintenance ? "Clôturer la maintenance" : "Déclarer une maintenance"}
                    </DialogTitle>
                    <DialogDescription>
                        {isAlreadyInMaintenance
                            ? `Terminer l'intervention en cours sur la ressource: ${resource?.name}. Elle redeviendra operational.`
                            : `Déclarer le début d'une intervention de maintenance pour la ressource: ${resource?.name}.`}
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="actionType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Action</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Action de maintenance" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {!isAlreadyInMaintenance && <SelectItem value="START">Mettre en maintenance (Déposer)</SelectItem>}
                                            {isAlreadyInMaintenance && <SelectItem value="FINISH">Terminer la maintenance (Rétablir)</SelectItem>}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="maintenanceType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Type d'intervention</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Type" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="PREVENTIVE">Préventive (Entretien régulier)</SelectItem>
                                            <SelectItem value="CURATIVE">Curative (Panne / Réparation)</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="description"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Description de l'intervention <span className="text-red-500">*</span></FormLabel>
                                    <FormControl>
                                        <Textarea
                                            placeholder="Indiquez les détails de la panne ou de l'entretien effectué..."
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <DialogFooter className="pt-4 border-t">
                            <Button type="button" variant="outline" onClick={onClose} disabled={submitting}>
                                Annuler
                            </Button>
                            <Button type="submit" disabled={submitting} className="bg-blue-600 hover:bg-blue-700 text-white">
                                {submitting ? (
                                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Log en cours...</>
                                ) : isAlreadyInMaintenance ? "Terminer l'intervention" : "Démarrer la maintenance"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
