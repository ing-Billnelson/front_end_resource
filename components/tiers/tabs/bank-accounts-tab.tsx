"use client"

import React, { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus, Trash2, Star, StarOff, Loader2, Building2, AlertCircle } from "lucide-react"
import { toast } from "sonner"
import { TierType } from "@/types/tiers"
import { CustomerManagementService } from "@/lib/services/CustomerManagementService"
import { SupplierManagementService } from "@/lib/services/SupplierManagementService"
import { SalesAgentManagementService } from "@/lib/services/SalesAgentManagementService"
import type { BankAccount } from "@/lib/models/BankAccount"

interface BankAccountsTabProps {
    tierId: string
    tierType: TierType
}

const getService = (type: TierType) => {
    switch (type) {
        case 'client': return {
            list: (id: string) => CustomerManagementService.getBankAccounts2(id),
            add: (id: string, data: BankAccount) => CustomerManagementService.addBankAccount2(id, data),
            remove: (id: string, baId: string) => CustomerManagementService.deleteBankAccount2(id, baId),
            setPrimary: (id: string, baId: string) => CustomerManagementService.setPrimaryBankAccount2(id, baId),
        }
        case 'fournisseur': return {
            list: (id: string) => SupplierManagementService.getBankAccounts(id),
            add: (id: string, data: BankAccount) => SupplierManagementService.addBankAccount(id, data),
            remove: (id: string, baId: string) => SupplierManagementService.deleteBankAccount(id, baId),
            setPrimary: (id: string, baId: string) => SupplierManagementService.setPrimaryBankAccount(id, baId),
        }
        case 'commercial': return {
            list: (id: string) => SalesAgentManagementService.getBankAccounts1(id),
            add: (id: string, data: BankAccount) => SalesAgentManagementService.addBankAccount1(id, data),
            remove: (id: string, baId: string) => SalesAgentManagementService.deleteBankAccount1(id, baId),
            setPrimary: (id: string, baId: string) => SalesAgentManagementService.setPrimaryBankAccount1(id, baId),
        }
        default: return null
    }
}

export function BankAccountsTab({ tierId, tierType }: BankAccountsTabProps) {
    const [accounts, setAccounts] = useState<BankAccount[]>([])
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)
    const [showForm, setShowForm] = useState(false)
    const [confirmDelete, setConfirmDelete] = useState<string | null>(null)
    const [form, setForm] = useState<Partial<BankAccount>>({ label: '', iban: '', swiftBic: '', bankName: '', currency: 'XAF' })

    const service = React.useMemo(() => getService(tierType), [tierType])

    const fetchAccounts = useCallback(async () => {
        if (!service) return
        setLoading(true)
        try {
            const data = await service.list(tierId)
            setAccounts(data || [])
        } catch (err) {
            console.error("Failed to load bank accounts:", err)
            setAccounts([])
        } finally {
            setLoading(false)
        }
    }, [tierId, service])

    useEffect(() => { fetchAccounts() }, [fetchAccounts])

    const handleAdd = async () => {
        if (!service || !form.iban) return
        setSaving(true)
        try {
            await service.add(tierId, form as BankAccount)
            setForm({ label: '', iban: '', swiftBic: '', bankName: '', currency: 'XAF' })
            setShowForm(false)
            await fetchAccounts()
        } catch (err) {
            console.error("Failed to add bank account:", err)
            toast.error("Erreur lors de l'ajout du compte bancaire")
        } finally {
            setSaving(false)
        }
    }

    const handleDelete = async (bankAccountId: string) => {
        if (!service) return
        setSaving(true)
        try {
            await service.remove(tierId, bankAccountId)
            setConfirmDelete(null)
            await fetchAccounts()
        } catch (err) {
            console.error("Failed to delete bank account:", err)
            toast.error("Erreur lors de la suppression")
        } finally {
            setSaving(false)
        }
    }

    const handleSetPrimary = async (bankAccountId: string) => {
        if (!service) return
        setSaving(true)
        try {
            await service.setPrimary(tierId, bankAccountId)
            await fetchAccounts()
        } catch (err) {
            console.error("Failed to set primary:", err)
        } finally {
            setSaving(false)
        }
    }

    if (tierType === 'prospect') {
        return (
            <div className="flex flex-col items-center justify-center py-8 text-gray-400">
                <AlertCircle className="h-8 w-8 mb-2" />
                <p className="text-sm">Les prospects n'ont pas de comptes bancaires</p>
            </div>
        )
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center py-12">
                <Loader2 className="h-6 w-6 animate-spin text-blue-500" />
            </div>
        )
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                    <Building2 className="h-4 w-4" />
                    Comptes Bancaires ({accounts.length})
                </h3>
                <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowForm(!showForm)}
                    className="text-xs"
                >
                    <Plus className="h-3.5 w-3.5 mr-1" />
                    Ajouter
                </Button>
            </div>

            {/* Add form */}
            {showForm && (
                <div className="border border-blue-200 bg-blue-50/50 rounded-lg p-4 space-y-3">
                    <p className="text-xs font-semibold text-blue-700 uppercase tracking-wider">Nouveau compte</p>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <Label className="text-xs">Libellé</Label>
                            <Input
                                placeholder="Ex: Compte principal"
                                value={form.label || ''}
                                onChange={e => setForm(f => ({ ...f, label: e.target.value }))}
                                className="h-8 text-sm"
                            />
                        </div>
                        <div>
                            <Label className="text-xs">Banque</Label>
                            <Input
                                placeholder="Ex: Afriland First Bank"
                                value={form.bankName || ''}
                                onChange={e => setForm(f => ({ ...f, bankName: e.target.value }))}
                                className="h-8 text-sm"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <Label className="text-xs">IBAN / RIB <span className="text-red-500">*</span></Label>
                            <Input
                                placeholder="CM21 XXXXX XXXXX XXXXX"
                                value={form.iban || ''}
                                onChange={e => setForm(f => ({ ...f, iban: e.target.value }))}
                                className="h-8 text-sm font-mono"
                            />
                        </div>
                        <div>
                            <Label className="text-xs">SWIFT / BIC</Label>
                            <Input
                                placeholder="AABORACMXXX"
                                value={form.swiftBic || ''}
                                onChange={e => setForm(f => ({ ...f, swiftBic: e.target.value }))}
                                className="h-8 text-sm font-mono"
                            />
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                        <div>
                            <Label className="text-xs">Devise</Label>
                            <Input
                                value={form.currency || 'XAF'}
                                onChange={e => setForm(f => ({ ...f, currency: e.target.value }))}
                                className="h-8 text-sm"
                            />
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-1">
                        <Button variant="ghost" size="sm" onClick={() => setShowForm(false)} className="text-xs">Annuler</Button>
                        <Button
                            size="sm"
                            onClick={handleAdd}
                            disabled={!form.iban || saving}
                            className="text-xs bg-blue-600 hover:bg-blue-700 text-white"
                        >
                            {saving ? <Loader2 className="h-3 w-3 animate-spin mr-1" /> : <Plus className="h-3 w-3 mr-1" />}
                            Enregistrer
                        </Button>
                    </div>
                </div>
            )}

            {/* List */}
            {accounts.length === 0 ? (
                <div className="text-center py-8 text-gray-400 text-sm">
                    Aucun compte bancaire enregistré
                </div>
            ) : (
                <div className="space-y-2">
                    {accounts.map(account => (
                        <div
                            key={account.id}
                            className={`flex items-center justify-between p-3 rounded-lg border transition-colors ${
                                account.primary
                                    ? 'border-amber-300 bg-amber-50/50'
                                    : 'border-gray-200 bg-white hover:bg-gray-50'
                            }`}
                        >
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium text-gray-800 truncate">
                                        {account.label || account.bankName || 'Compte'}
                                    </span>
                                    {account.primary && (
                                        <span className="text-[10px] bg-amber-200 text-amber-800 px-1.5 py-0.5 rounded-full font-semibold">
                                            PRINCIPAL
                                        </span>
                                    )}
                                </div>
                                <p className="text-xs text-gray-500 font-mono mt-0.5">{account.iban}</p>
                                {account.swiftBic && (
                                    <p className="text-[10px] text-gray-400">SWIFT: {account.swiftBic} • {account.currency || 'XAF'}</p>
                                )}
                            </div>
                            <div className="flex items-center gap-1 ml-2">
                                {!account.primary && (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => handleSetPrimary(account.id!)}
                                        disabled={saving}
                                        className="h-7 w-7 p-0 text-gray-400 hover:text-amber-500"
                                        title="Définir comme principal"
                                    >
                                        <StarOff className="h-3.5 w-3.5" />
                                    </Button>
                                )}
                                {account.primary && (
                                    <Star className="h-3.5 w-3.5 text-amber-500 fill-amber-500 mx-1.5" />
                                )}
                                {confirmDelete === account.id ? (
                                    <div className="flex items-center gap-1">
                                        <Button
                                            variant="destructive"
                                            size="sm"
                                            onClick={() => handleDelete(account.id!)}
                                            disabled={saving}
                                            className="h-6 text-[10px] px-2"
                                        >
                                            Confirmer
                                        </Button>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => setConfirmDelete(null)}
                                            className="h-6 text-[10px] px-2"
                                        >
                                            Non
                                        </Button>
                                    </div>
                                ) : (
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        onClick={() => setConfirmDelete(account.id!)}
                                        disabled={saving}
                                        className="h-7 w-7 p-0 text-gray-400 hover:text-red-500"
                                        title="Supprimer"
                                    >
                                        <Trash2 className="h-3.5 w-3.5" />
                                    </Button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}
