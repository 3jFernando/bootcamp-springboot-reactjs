'use client'

import { FormProduct } from "@/components/modules/products/Form";

import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { useProduct } from "@/hooks/products/product";
import { TProduct } from "@/contracts/product.type";

export default function CreateProduct() {

  const { isLoadingCreate, createProduct } = useProduct()
  const router = useRouter()

  const handleCreateProduct = (product: TProduct) => {
    toast.promise(createProduct(product.name), {
      loading: 'Creando producto...',
      success: (response) => {
        router.push("/admin/products")
        return response?.message
      },
      error: (error) => error?.message
    });
  }

  return (
    <>

      <div className="flex items-center mb-2 bg-background text-foreground">
        <Link href="/admin/products" className="flex items-center gap-2">
          <ChevronLeft />
          Cancelar
        </Link>
      </div>

      <div className="mt-2 flex items-center justify-center">
        <FormProduct action="CREATE" onProcess={handleCreateProduct} isLoading={isLoadingCreate} isLoadingAction={isLoadingCreate} />
      </div>

    </>
  );
}
