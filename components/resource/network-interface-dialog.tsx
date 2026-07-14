"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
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
    ipAddress: z.string().refine((val) => {
        if (!val) return true;
        return /^(?:[0-9]{1,3}\.){3}[0-9]{1,3}$/.test(val);
    }, { message: "Adresse IP invalide (ex: 192.168.1.100)" }),
    macAddress: z.string().refine((val) => {
        if (!val) return true;
        return /^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$/.test(val);
    }, { message: "Adresse MAC invalide (ex: 00:1A:2B:3C:4D:5E)" }),
});

type FormValues = z.infer<typeof schema>;

export function NetworkInterfaceDialog({ isOpen, onClose, resource, onSuccess }: Props) {
    const [submitting, setSubmitting] = useState(false);

    const form = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            ipAddress: "",
            macAddress: "",
        },
    });

    useEffect(() => {
        if (resource && isOpen) {
            form.reset({
                ipAddress: resource.ipAddress || "",
                macAddress: resource.macAddress || "",
            });
        }
    }, [resource, isOpen, form]);

    const onSubmit = async (values: FormValues) => {
        if (!resource) return;
        setSubmitting(true);
        try {
            await ResourceService.recordNetworkObservation(resource.id, {
                ipAddress: values.ipAddress || undefined,
                macAddress: values.macAddress || undefined,
            });
            toast.success("Interface réseau enregistrée avec succès");
            onSuccess();
            onClose();
        } catch (e: any) {
            console.error(e);
            toast.error(e?.message || "Erreur de l'enregistrement de l'interface réseau");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Configurer l'interface réseau</DialogTitle>
                    <DialogDescription>
                        Associez des adresses réseau (IP/MAC) à la ressource : <strong>{resource?.name}</strong>.
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="ipAddress"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Adresse IP</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ex: 192.168.1.150" {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="macAddress"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Adresse MAC</FormLabel>
                                    <FormControl>
                                        <Input placeholder="Ex: 00:1A:2B:3C:4D:5E" {...field} />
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
                                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Enregistrement...</>
                                ) : "Enregistrer"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
