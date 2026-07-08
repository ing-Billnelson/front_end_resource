"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useTiersStore } from "@/lib/tiers/store"
import { Tier } from "@/types/tiers"
import { Plus, Building, CreditCard, Loader2, Sparkles } from "lucide-react"
import { toast } from "sonner"
import { getTierBankAccountService } from "@/lib/tiers/tier-bank-accounts"

const bancaireSchema = z.object({
    banque: z.string().min(2, "Nom de la banque requis"),
    iban: z.string().min(10, "IBAN requis (min 10 caractères)"),
    bic: z.string().min(4, "BIC requis (min 4 caractères)").max(11),
})

interface AssignCompteDialogProps {
    tier: Tier
    type: "comptable" | "bancaire"
    compact?: boolean
}

export function AssignCompteDialog({ tier, type, compact = false }: AssignCompteDialogProps) {
    const [open, setOpen] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const { assignAccountingAccount, syncTierBankAccounts } = useTiersStore()

    const bancaireForm = useForm<z.infer<typeof bancaireSchema>>({
        resolver: zodResolver(bancaireSchema),
        defaultValues: { banque: "", iban: "", bic: "" },
    })

    const handleAutoAssignComptable = async () => {
        try {
            setIsSaving(true)
            await assignAccountingAccount(tier.id)
            toast.success("Compte comptable généré par le backend.")
            setOpen(false)
        } catch (error: any) {
            toast.error(error?.message ?? "Impossible de générer le compte comptable.")
        } finally {
            setIsSaving(false)
        }
    }

    const handleAssignBancaire = async (values: z.infer<typeof bancaireSchema>) => {
        const service = getTierBankAccountService(tier.type)
        if (!service) {
            toast.error("Comptes bancaires non disponibles pour ce type de tiers.")
            return
        }
        try {
            setIsSaving(true)
            await service.add(tier.id, {
                label: values.banque,
                bankName: values.banque,
                iban: values.iban.replace(/\s/g, ""),
                swiftBic: values.bic.toUpperCase(),
                currency: "XAF",
                primary: true,
            })
            await syncTierBankAccounts(tier.id, tier.type)
            toast.success("Compte bancaire ajouté.")
            bancaireForm.reset()
            setOpen(false)
        } catch (error: any) {
            toast.error(error?.message ?? "Impossible d'ajouter le compte bancaire.")
        } finally {
            setIsSaving(false)
        }
    }

    const isComptable = type === "comptable"
    const Icon = isComptable ? Building : CreditCard
    const buttonLabel = isComptable
        ? tier.accountingAccount
            ? "Compte assigné"
            : "Générer"
        : "Ajouter compte"

    const ohadaHint =
        tier.type === "client"
            ? "411xxx (Clients)"
            : tier.type === "fournisseur"
              ? "401xxx (Fournisseurs)"
              : tier.type === "commercial"
                ? "421xxx (Commerciaux)"
                : "469xxx (Prospects)"

    return (
        <>
            <Button
                variant={compact ? "ghost" : "outline"}
                size="sm"
                className={
                    compact
                        ? "h-6 w-6 p-0 text-gray-500"
                        : "h-7 px-2 py-0 text-xs border-orange-300 text-orange-700 hover:bg-orange-100"
                }
                disabled={isComptable && !!tier.accountingAccount}
                onClick={(e) => {
                    e.stopPropagation()
                    setOpen(true)
                }}
            >
                {compact ? <Plus className="h-3 w-3" /> : buttonLabel}
            </Button>

            <Dialog open={open} onOpenChange={setOpen}>
                <DialogContent className="sm:max-w-md" onClick={(e) => e.stopPropagation()}>
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <Icon className="h-5 w-5 text-blue-600" />
                            {isComptable
                                ? `Compte comptable — ${tier.name}`
                                : `Ajouter Compte Bancaire — ${tier.name}`}
                        </DialogTitle>
                    </DialogHeader>

                    {isComptable ? (
                        <div className="space-y-4">
                            <div className="rounded-lg bg-blue-50 border border-blue-200 p-4 text-sm text-blue-800 space-y-2">
                                <p className="font-medium flex items-center gap-2">
                                    <Sparkles className="h-4 w-4" />
                                    Attribution automatique (backend)
                                </p>
                                <p>
                                    Le numéro de compte OHADA ({ohadaHint}) est calculé côté serveur
                                    selon les tiers déjà enregistrés dans votre organisation. Aucune saisie
                                    manuelle n&apos;est nécessaire.
                                </p>
                            </div>
                            <DialogFooter>
                                <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                                    Annuler
                                </Button>
                                <Button
                                    type="button"
                                    disabled={isSaving}
                                    className="bg-blue-600 hover:bg-blue-700 text-white"
                                    onClick={handleAutoAssignComptable}
                                >
                                    {isSaving ? (
                                        <Loader2 className="h-4 w-4 animate-spin" />
                                    ) : (
                                        <>
                                            <Sparkles className="h-4 w-4 mr-2" />
                                            Générer le compte comptable
                                        </>
                                    )}
                                </Button>
                            </DialogFooter>
                        </div>
                    ) : (
                        <Form {...bancaireForm}>
                            <form
                                onSubmit={bancaireForm.handleSubmit(handleAssignBancaire)}
                                className="space-y-4"
                            >
                                <FormField
                                    control={bancaireForm.control}
                                    name="banque"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Nom de la banque</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Ex: Afriland First Bank, BICEC, SCB..."
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={bancaireForm.control}
                                    name="iban"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>IBAN / Numéro de compte</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="CM21 XXXX XXXX XXXX XXXX"
                                                    className="font-mono"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={bancaireForm.control}
                                    name="bic"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Code BIC / SWIFT</FormLabel>
                                            <FormControl>
                                                <Input
                                                    placeholder="Ex: CCECMCMXXXX"
                                                    className="font-mono"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage />
                                        </FormItem>
                                    )}
                                />
                                <DialogFooter>
                                    <Button type="button" variant="outline" onClick={() => setOpen(false)}>
                                        Annuler
                                    </Button>
                                    <Button
                                        type="submit"
                                        disabled={isSaving}
                                        className="bg-blue-600 hover:bg-blue-700 text-white"
                                    >
                                        {isSaving ? (
                                            <Loader2 className="h-4 w-4 animate-spin" />
                                        ) : (
                                            "Ajouter"
                                        )}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </Form>
                    )}
                </DialogContent>
            </Dialog>
        </>
    )
}
