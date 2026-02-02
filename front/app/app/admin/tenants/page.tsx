'use client'

import { ListTenants } from "@/components/modules/tenants/TableHistory";
import { Button } from "@/components/ui/button"
import { useTenants } from "@/hooks/tenants/tenants";
import { Building2Icon, PlusCircleIcon } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function User() {

  const { getTenants, tenants } = useTenants()

  useEffect(() => {
    getTenants()
  }, [])

  return (
    <>

      <div className="flex gap-4 items-center justify-between p-4 bg-background text-foreground">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Building2Icon />
          Empresas
          <small>({tenants.length})</small>
        </h1>
        <div className="flex gap-4">
          <Link href="/admin/tenants/create">
            <Button variant="outline"><PlusCircleIcon /> Crear empresa</Button>
          </Link>
        </div>
      </div>

      <div className="mt-2">
        <ListTenants />
      </div>

    </>
  );
}
