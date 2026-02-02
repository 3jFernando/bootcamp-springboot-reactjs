import { BtnBasic } from "@/components/shared/BtnBasic"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Toggle } from "@/components/ui/toggle"
import { TProductTenant } from "@/contracts/productTenant.type"
import { Badge, BombIcon, CheckCircleIcon, DeleteIcon, Loader2, TrashIcon } from "lucide-react"

interface TProps {
    products: TProductTenant[]
    isLoading: boolean,
    isTenant?: boolean,
    onUnassignProduct?: (productId: string) => void
}

export default function AssignedProducts({ products, isLoading, onUnassignProduct }: TProps) {
    return (
        <div>
            {isLoading ? (
                <div className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Cargando productos...
                </div>
            ) : (
                <div>
                    {products.length > 0 ? (
                        <div>
                            {products.map((product) => (
                                <div key={product.id} className="shadow-sm mb-1 rounded-md flex justify-between items-center gap-2 hover:bg-gray-100 p-2">
                                    <div className="flex items-center gap-2">
                                        <Badge />
                                        <p>{product.name}</p>
                                    </div>
                                    {onUnassignProduct && (
                                        <BtnBasic variant="destructive" onClick={() => onUnassignProduct(product.productId)}>
                                            <TrashIcon size={10} />
                                            <span className="text-xs">desactivar</span>
                                        </BtnBasic>
                                    )}
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p>No hay productos asignados</p>
                    )}
                </div>
            )}
        </div>
    )
}