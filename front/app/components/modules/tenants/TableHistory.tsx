'use client'

import { ITenant } from "@/contracts/tenants.interface"
import { TableComponent } from "@/components/shared/Table"
import { useTenants } from "@/hooks/tenants/tenants"
import { EyeIcon, EyeOffIcon } from "lucide-react"
import { useRouter } from "next/navigation"

export const ListTenants = () => {

    const router = useRouter()

    const { tenants, isLoading } = useTenants()

    const headers = [
        { key: "dbName", label: "Empresa" },
        { key: "dbHost", label: "Host" },
        { key: "dbPort", label: "Puerto" },
        { key: "status", label: "Estado" },
    ]
    const rows = tenants.map((tenant: ITenant) => ({
        ...tenant,
        status: tenant.status === 'ACTIVE' ? <EyeIcon className="text-blue-400" /> : <EyeOffIcon className="text-red-400" />,
    }))

    const btnUpdate = (tenant: ITenant): void => router.push(`/admin/tenants/${tenant.tenantId}`)

    return (
        <div>
            <TableComponent headers={headers} rows={rows} isLoading={isLoading}                
                onEdit={btnUpdate}
            />
        </div>
    )
}