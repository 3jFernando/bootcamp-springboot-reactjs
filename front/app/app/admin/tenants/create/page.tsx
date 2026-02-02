'use client'

import { FormTenant } from "@/components/modules/tenants/form";

import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { useTenant } from "@/hooks/tenants/tenant";
import { TTenant } from "@/contracts/tenant.interface";

export default function CreateTenant() {

  const { isLoadingCreate, createTenant } = useTenant()
  const router = useRouter()

  const handleCreateTenant = (tenant: TTenant) => {
    toast.promise(createTenant(tenant.dbName), {
      loading: 'Creando empresa...',
      success: (response) => {
        router.push("/admin/tenants")
        return response?.message
      },
      error: (error) => error?.message
    });
  }

  return (
    <>

      <div className="flex items-center mb-2 bg-background text-foreground">
        <Link href="/admin/tenants" className="flex items-center gap-2">
          <ChevronLeft />
          Cancelar
        </Link>
      </div>

      <div className="mt-2 flex items-center justify-center">
        <FormTenant action="CREATE" onProcess={handleCreateTenant} isLoading={isLoadingCreate} isLoadingAction={isLoadingCreate} />
      </div>

    </>
  );
}
