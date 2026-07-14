"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { AgenciesService } from "@/lib/services/AgenciesService";
import { EmployeesRolesService } from "@/lib/services/EmployeesRolesService";
import { OrganizationsService } from "@/lib/services/OrganizationsService";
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
    assigneeType: z.enum(["USER", "AGENCY", "ORGANIZATION"]),
    assigneeId: z.string().min(1, "Veuillez sélectionner un assignataire"),
});

type FormValues = z.infer<typeof schema>;

export function AssignmentDialog({ isOpen, onClose, resource, onSuccess }: Props) {
    const [submitting, setSubmitting] = useState(false);
    const [users, setUsers] = useState<any[]>([]);
    const [agencies, setAgencies] = useState<any[]>([]);
    const [orgs, setOrgs] = useState<any[]>([]);

    const [loadingItems, setLoadingItems] = useState(false);

    const form = useForm<FormValues>({
        resolver: zodResolver(schema),
        defaultValues: {
            assigneeType: "USER",
            assigneeId: "",
        },
    });

    const selectedType = form.watch("assigneeType");

    useEffect(() => {
        async function loadData() {
            if (!isOpen) return;
            setLoadingItems(true);
            try {
                const [uList, aList, oList] = await Promise.all([
                    EmployeesRolesService.getEmployees().catch(() => []),
                    AgenciesService.getActive().catch(() => []),
                    OrganizationsService.getMyOrganizations().catch(() => []),
                ]);
                setUsers(uList);
                setAgencies(aList);
                setOrgs(oList);
            } catch (err) {
                console.error("Erreur chargement listes affectation:", err);
            } finally {
                setLoadingItems(false);
            }
        }
        loadData();
    }, [isOpen]);

    useEffect(() => {
        form.setValue("assigneeId", "");
    }, [selectedType, form]);

    const onSubmit = async (values: FormValues) => {
        if (!resource) return;
        setSubmitting(true);
        try {
            await ResourceService.assignResource(resource.id, values.assigneeType, values.assigneeId);
            toast.success("Affectation enregistrée avec succès");
            onSuccess();
            onClose();
        } catch (e: any) {
            console.error(e);
            toast.error(e?.message || "Erreur de l'affectation de la ressource");
        } finally {
            setSubmitting(false);
        }
    };

    const getSelectItemOptions = () => {
        if (selectedType === "USER") {
            return users.map((u) => (
                <SelectItem key={u.id} value={u.id ?? ""}>
                    {u.userFirstName} {u.userLastName} ({u.roleName || "Collaborateur"})
                </SelectItem>
            ));
        }
        if (selectedType === "AGENCY") {
            return agencies.map((a) => (
                <SelectItem key={a.id} value={a.id}>
                    {a.name}
                </SelectItem>
            ));
        }
        if (selectedType === "ORGANIZATION") {
            return orgs.map((o) => (
                <SelectItem key={o.id} value={o.id}>
                    {o.name || o.legalName}
                </SelectItem>
            ));
        }
        return null;
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>Affecter la ressource</DialogTitle>
                    <DialogDescription>
                        Choisissez la personne, le site ou l'organisation à laquelle affecter cette ressource : <strong>{resource?.name}</strong>.
                    </DialogDescription>
                </DialogHeader>

                <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                        <FormField
                            control={form.control}
                            name="assigneeType"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Type d'affectation</FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Type d'affectation" />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            <SelectItem value="USER">Utilisateur / Employé</SelectItem>
                                            <SelectItem value="AGENCY">Agence / Site</SelectItem>
                                            <SelectItem value="ORGANIZATION">Organisation / Tiers</SelectItem>
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <FormField
                            control={form.control}
                            name="assigneeId"
                            render={({ field }) => (
                                <FormItem>
                                    <FormLabel>Affecté à <span className="text-red-500">*</span></FormLabel>
                                    <Select onValueChange={field.onChange} value={field.value}>
                                        <FormControl>
                                            <SelectTrigger>
                                                <SelectValue placeholder={loadingItems ? "Chargement..." : "Sélectionner..."} />
                                            </SelectTrigger>
                                        </FormControl>
                                        <SelectContent>
                                            {loadingItems ? (
                                                <SelectItem value="_loading" disabled>Chargement des entités...</SelectItem>
                                            ) : getSelectItemOptions()}
                                        </SelectContent>
                                    </Select>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />

                        <DialogFooter className="pt-4 border-t">
                            <Button type="button" variant="outline" onClick={onClose} disabled={submitting}>
                                Annuler
                            </Button>
                            <Button type="submit" disabled={submitting || loadingItems} className="bg-blue-600 hover:bg-blue-700 text-white">
                                {submitting ? (
                                    <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Affectation...</>
                                ) : "Confirmer l'affectation"}
                            </Button>
                        </DialogFooter>
                    </form>
                </Form>
            </DialogContent>
        </Dialog>
    );
}
