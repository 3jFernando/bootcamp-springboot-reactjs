'use client'

import AssignedProducts from "@/components/modules/tenants/assignedProducts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useProducts } from "@/hooks/products-tenants/products-tenants"

import { Badge } from "lucide-react"
import { useEffect } from "react"

export default function Profile() {

  const { assignedProducts, getAssignedProducts, isLoading } = useProducts()

  useEffect(() => {
    getAssignedProducts()
  }, [])

  return (
    <div>
      {/* Listado de productos */}
      <Card className="w-full">
          <CardHeader className="flex flex-row items-center gap-4">
            <div>
              <CardTitle className="flex items-center gap-2"><Badge /> Productos </CardTitle>
              <CardDescription className="text-xs mt-1 ml-8">
                {assignedProducts.length} Productos asignados a la empresa
              </CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            <AssignedProducts products={assignedProducts} isLoading={isLoading} isTenant={true} />
          </CardContent>
        </Card>
      
    </div>
  )
}
