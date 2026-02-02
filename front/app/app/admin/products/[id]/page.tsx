'use client'

import { FormProduct } from "@/components/modules/products/Form";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { useProduct } from "@/hooks/products/product";
import { useEffect } from "react";
import { TProduct } from "@/contracts/product.type";
import { toast } from "sonner";

export default function NewProduct() {

  const router = useRouter()
  const { id } = useParams<{ id: string }>()

  const { product, getProductById, updateProduct, isLoadingUpdate } = useProduct()

  useEffect(() => {
    if (id) {
      getProductById(id)
    }
  }, [id])

  const handleUpdateProduct = (product: TProduct) => {
      toast.promise(updateProduct(product.id!, product), {
        loading: 'Actualizando producto...',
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
        <FormProduct action="UPDATE" isLoading={isLoadingUpdate} onProcess={handleUpdateProduct} product={product} />
      </div>

    </>
  );
}
