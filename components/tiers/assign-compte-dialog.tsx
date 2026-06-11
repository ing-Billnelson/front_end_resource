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
import { Plus, Building, CreditCard, Wand2, Loader2 } from "lucide-react"
import { toast } from "sonner"
import { suggestAccountingAccount } from "@/lib/tiers/backend-mapper"
import { getTierBankAccountService } from "@/lib/tiers/tier-bank-accounts"

const comptableSchema = z.object({
    accountingAccount: z
        .string()
        .min(3, "Le numéro de compte doit avoir au moins 3 caractères")
        .regex(/^[0-9]/, "Doit commencer par un chiffre (ex: 411001, 401002)"),
})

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
    const [isGenerating, setIsGenerating] = useState(false)
    const [isSaving, setIsSaving] = useState(false)
    const { updateTier, syncTierBankAccounts } = useTiersStore()

    const comptableForm = useForm<z.infer<typeof comptableSchema>>({
        resolver: zodResolver(comptableSchema),
        defaultValues: { accountingAccount: tier.accountingAccount || "" },
    })

    const bancaireForm = useForm<z.infer<typeof bancaireSchema>>({
        resolver: zodResolver(bancaireSchema),
        defaultValues: { banque: "", iban: "", bic: "" },
    })

    const handleAssignComptable = async (values: z.infer<typeof comptableSchema>) => {
        try {
            setIsSaving(true)
            await updateTier(tier.id, { accountingAccount: values.accountingAccount })
            toast.success("Compte comptable assigné.")
            setOpen(false)
        } catch (error: any) {
            toast.error(error?.message ?? "Impossible d'assigner le compte comptable.")
        } finally {
            setIsSaving(false)
        }
    }

    const handleGenerateAccount = () => {
        setIsGenerating(true)
        try {
            const generated = suggestAccountingAccount(tier.type, tier.id)
            comptableForm.setValue("accountingAccount", generated)
            toast.success(`Suggestion OHADA : ${generated}`)
        } finally {
            setIsGenerating(false)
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
            ? "Modifier compte"
            : "Assigner"
        : "Ajouter compte"

    const suggestedAccount = isComptable
        ? tier.type === "client"
            ? "411"
            : tier.type === "fournisseur"
              ? "401"
              : tier.type === "commercial"
                ? "421"
                : "469"
        : ""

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
                                ? `Assigner Compte Comptable — ${tier.name}`
                                : `Ajouter Compte Bancaire — ${tier.name}`}
                        </DialogTitle>
                    </DialogHeader>

                    {isComptable ? (
                        <Form {...comptableForm}>
                            <form
                                onSubmit={comptableForm.handleSubmit(handleAssignComptable)}
                                className="space-y-4"
                            >
                                <div className="rounded-lg bg-blue-50 border border-blue-200 p-3 text-xs text-blue-700">
                                    <p className="font-medium mb-1">Format OHADA :</p>
                                    <p>
                                        • Client → <code className="bg-blue-100 px-1 rounded">411XXX</code>{" "}
                                        (Clients)
                                    </p>
                                    <p>
                                        • Fournisseur →{" "}
                                        <code className="bg-blue-100 px-1 rounded">401XXX</code> (Fournisseurs)
                                    </p>
                                    <p>
                                        • Commercial →{" "}
                                        <code className="bg-blue-100 px-1 rounded">421XXX</code> (Personnel)
                                    </p>
                                </div>
                                <FormField
                                    control={comptableForm.control}
                                    name="accountingAccount"
                                    render={({ field }) => (
                                        <FormItem>
                                            <FormLabel>Numéro de Compte Comptable</FormLabel>
                                            <div className="flex gap-2">
                                                <FormControl>
                                                    <Input
                                                        placeholder={`${suggestedAccount}001`}
                                                        className="font-mono text-lg"
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <Button
                                                    type="button"
                                                    variant="secondary"
                                                    onClick={handleGenerateAccount}
                                                    disabled={isGenerating}
                                                >
                                                    {isGenerating ? (
                                                        <Loader2 className="h-4 w-4 animate-spin" />
                                                    ) : (
                                                        <Wand2 className="h-4 w-4 mr-2" />
                                                    )}
                                                    {isGenerating ? "" : "Suggérer"}
                                                </Button>
                                            </div>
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
                                        {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : "Assigner"}
                                    </Button>
                                </DialogFooter>
                            </form>
                        </Form>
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
