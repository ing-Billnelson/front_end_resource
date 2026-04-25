import { UserManagementView } from "@/components/personnel/users/user-management-view"

export default function UsersPage() {
    return (
        <div className="h-full flex flex-col gap-4">
            <div className="flex-shrink-0">
                <h1 className="text-xl lg:text-2xl font-bold tracking-tight">Gestion des Employés</h1>
                <p className="text-muted-foreground text-sm">
                    Invitez des collaborateurs, assignez des rôles et gérez leurs accès.
                </p>
            </div>
            <div className="flex-grow min-h-0">
                <UserManagementView />
            </div>
        </div>
    )
}
