"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ResourceService } from "@/lib/services/ResourceService";
import { Resource } from "@/types/resource";
import { AlertTriangle, Loader2 } from "lucide-react";
import { toast } from "sonner";

interface Props {
    isOpen: boolean;
    onClose: () => void;
    resource: Resource | null;
    onSuccess: () => void;
}

export function DisposeDialog({ isOpen, onClose, resource, onSuccess }: Props) {
    const [submitting, setSubmitting] = useState(false);

    const handleDispose = async () => {
        if (!resource) return;
        setSubmitting(true);
        try {
            await ResourceService.disposeResource(resource.id);
            toast.success("Ressource mise au rebut avec succès");
            onSuccess();
            onClose();
        } catch (e: any) {
            console.error(e);
            toast.error(e?.message || "Erreur lors de la mise au rebut de la ressource");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Dialog open={isOpen} onOpenChange={(open) => { if (!open) onClose(); }}>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <div className="flex items-center gap-2 text-red-600 font-semibold mb-1">
                        <AlertTriangle className="h-5 w-5" />
                        <DialogTitle className="text-red-600">Confirmer la mise au rebut</DialogTitle>
                    </div>
                    <DialogDescription className="text-gray-600">
                        Êtes-vous sûr de vouloir mettre au rebut la ressource <strong>{resource?.name}</strong> (Code: {resource?.resourceCode}) ?
                    </DialogDescription>
                </DialogHeader>

                <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs text-red-800 space-y-1">
                    <p className="font-semibold">⚠️ Attention :</p>
                    <p>Cette action est irréversible. Une fois mise au rebut (DISPOSED) :</p>
                    <ul className="list-disc list-inside ml-1 space-y-0.5">
                        <li>Il sera impossible d'affecter cette ressource.</li>
                        <li>Il sera impossible de la mettre ou planifier en maintenance.</li>
                        <li>Le statut passera de façon permanente en mise au rebut.</li>
                    </ul>
                </div>

                <DialogFooter className="pt-4 border-t">
                    <Button type="button" variant="outline" onClick={onClose} disabled={submitting}>
                        Annuler
                    </Button>
                    <Button
                        type="button"
                        onClick={handleDispose}
                        disabled={submitting}
                        className="bg-red-600 hover:bg-red-700 text-white"
                    >
                        {submitting ? (
                            <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Mise au rebut...</>
                        ) : "Confirmer la mise au rebut"}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
}
