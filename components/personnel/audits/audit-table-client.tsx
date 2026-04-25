"use client";

import type { SystemAudit } from '@/lib/models/SystemAudit';
import { DataTable } from '@/components/ui/data-table';
import { ColumnDef } from '@tanstack/react-table';
import { format } from 'date-fns';

interface AuditTableClientProps {
    data: SystemAudit[];
}

export function AuditTableClient({ data }: AuditTableClientProps) {
    const columns: ColumnDef<SystemAudit>[] = [
        { header: 'Utilisateur', accessorKey: 'user' },
        { header: 'Action', accessorKey: 'action', cell: ({row}) => <div className="w-[350px] truncate">{row.original.action}</div> },
        { id: 'date',  header: 'Date',  accessorFn: (row) => row.date, cell: ({row}) => { const d = row.original.date; return d ? format(new Date(d), 'dd/MM/yyyy') : '–' } },
        { id: 'heure', header: 'Heure', accessorFn: (row) => row.date, cell: ({row}) => { const d = row.original.date; return d ? format(new Date(d), 'HH:mm:ss')  : '–' } },
        { header: 'Remarques', accessorKey: 'remarks' },
    ];

    return <DataTable columns={columns} data={data} />;
}