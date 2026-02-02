'use client'

import { TProduct } from "@/contracts/product.type"
import { TableComponent } from "@/components/shared/Table"
import { useProducts } from "@/hooks/products/products"
import { useRouter } from "next/navigation"

export const ListProducts = () => {

    const router = useRouter()

    const { products, isLoading } = useProducts()

    const headers = [
        { key: "id", label: "#" },
        { key: "name", label: "Nombre" }
    ]

    const btnUpdate = (product: TProduct): void => router.push(`/admin/products/${product.id}`)

    return (
        <div>
            <TableComponent headers={headers} rows={products} isLoading={isLoading}                
                onEdit={btnUpdate}
            />
        </div>
    )
}