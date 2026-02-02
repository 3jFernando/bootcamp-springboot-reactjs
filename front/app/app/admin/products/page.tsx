'use client'

import { ListProducts } from "@/components/modules/products/TableHistory";
import { Button } from "@/components/ui/button"
import { useProducts } from "@/hooks/products/products";
import { ListIcon, PlusCircleIcon } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function Products() {

  const { getProducts, products } = useProducts()

  useEffect(() => {
    getProducts()
  }, [])

  return (
    <>

      <div className="flex gap-4 items-center justify-between p-4 bg-background text-foreground">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <ListIcon />
          Productos
          <small>({products.length})</small>
        </h1>
        <div className="flex gap-4">
          <Link href="/admin/products/create">
            <Button variant="outline"><PlusCircleIcon /> Crear producto</Button>
          </Link>
        </div>
      </div>

      <div className="mt-2">
        <ListProducts />
      </div>

    </>
  );
}
