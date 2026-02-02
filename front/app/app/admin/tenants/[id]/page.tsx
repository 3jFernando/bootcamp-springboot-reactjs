'use client'

import { FormTenant } from "@/components/modules/tenants/form";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Badge, ChevronLeft, PlusIcon } from "lucide-react";
import { useTenant } from "@/hooks/tenants/tenant";
import { useEffect, useState } from "react";
import { TTenant } from "@/contracts/tenant.interface";
import { toast } from "sonner";
import AssignedProducts from "@/components/modules/tenants/assignedProducts";
import { useProducts } from "@/hooks/products/products";
import { useProduct } from "@/hooks/products/product";
import { useProducts as useProductsTenants } from "@/hooks/products-tenants/products-tenants";
import { useAuthStore } from "@/store/auth/auth";
import { DialogComponent } from "@/components/shared/Dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { BtnBasic } from "@/components/shared/BtnBasic";
import { TProduct } from "@/contracts/product.type";
import ProductsList from "@/components/modules/tenants/productsList";
import { TProductTenant } from "@/contracts/productTenant.type";
import { AlertDialogComponent } from "@/components/shared/AlertDialog";

export default function NewUser() {

  const router = useRouter()
  const { id } = useParams<{ id: string }>()
  const baseDataToConfirm = {
    open: false,
    title: "Confirmar desasignación",
    description: "¿Estas seguro de desasignar este producto?",
    productId: ""
  }

  const { setTenantId } = useAuthStore()
  const { tenant, getTenantById, updateTenant, isLoadingUpdate } = useTenant()
  const { assignedProducts, getAssignedProducts } = useProductsTenants()
  const [ alertConfirm , setAlertConfirm] = useState(baseDataToConfirm)
  const [open, setOpen] = useState(false)
  const { products, getProducts } = useProducts()
  const { assignProduct, isLoadingAssign } = useProduct()

  useEffect(() => {
    if (id) {
      getTenantById(id)
    }
  }, [id])

  useEffect(() => {
    if (tenant) {
      setTenantId(tenant.dbName)
      getAssignedProducts()
    }
  }, [tenant])

  const productToAssign = products
    .map((product: TProduct) => {
      const isAssigned = assignedProducts.some((assignedProduct: TProductTenant) => assignedProduct.productId === product.id && assignedProduct.status === 'ACTIVE')
      if (!isAssigned) {
        return product
      }
    })
    .filter((product: TProduct) => product)

  const handleUpdateTenant = (tenant: TTenant) => {
    toast.promise(updateTenant(tenant.tenantId!, tenant), {
      loading: 'Actualizando empresa...',
      success: (response) => {
        router.push("/admin/tenants")
        return response?.message
      },
      error: (error) => error?.message
    });
  }

  const onHandleOpenDialogAssignProducts = () => {
    setOpen(true)
    getProducts()
  }

  const onHandleAssignProducts = (productId: string) => {
    const productName = productToAssign.find((product: TProduct) => product.id === productId)?.name
    setAlertConfirm({
      open: true,
      title: "Confirmar asignación",
      description: `¿Estas seguro de asignar el producto ${productName}?`,
      productId
    })
  }

  const onHandleUnassignProducts = (productId: string) => {
    const productName = assignedProducts.find((product: TProductTenant) => product.productId === productId)?.name
    setAlertConfirm({
      open: true,
      title: "Confirmar desactivar",
      description: `¿Estas seguro de desactivar el producto ${productName}?`,
      productId
    })
  }

  const onHandleConfirm = () => {
    setAlertConfirm(baseDataToConfirm)
    toast.promise(assignProduct(alertConfirm.productId!), {
      loading: 'Procesando, espera...',
      success: (response) => {
        getAssignedProducts()
        setOpen(false)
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

      <AlertDialogComponent title={alertConfirm.title} description={alertConfirm.description} onConfirm={() => onHandleConfirm()} onCancel={() => setAlertConfirm(baseDataToConfirm)} open={alertConfirm.open} />

      {/* Dialogo de productos */}
      <DialogComponent open={open} onOpenChange={setOpen} title="Asignar productos" description="Selecciona los productos que deseas asignar a la empresa">
        <ProductsList products={productToAssign} onAssignProduct={onHandleAssignProducts} isLoadingAssign={isLoadingAssign} />
      </DialogComponent>

      <div className="m-auto mt-2 grid grid-cols-2 gap-2 w-full">
        {/* Formulario de actualización de empresa */}
        <FormTenant action="UPDATE" isLoading={isLoadingUpdate} onProcess={handleUpdateTenant} tenant={tenant} />

        {/* Productos asignados */}
        <Card className="w-full">
          <CardHeader className="flex flex-row items-center gap-4">
            <div className="w-full flex items-center justify-between gap-2">
              <div>
                <strong>Productos asignados</strong>
                <p className="text-xs">Productos asignados a la empresa</p>
              </div>
              <BtnBasic onClick={() => onHandleOpenDialogAssignProducts()}>
                <PlusIcon size={12} />
              </BtnBasic>
            </div>
          </CardHeader>
          <CardContent>
            <AssignedProducts products={assignedProducts} isLoading={isLoadingUpdate} onUnassignProduct={onHandleUnassignProducts} />
          </CardContent>
        </Card>

      </div>

    </>
  );
}
