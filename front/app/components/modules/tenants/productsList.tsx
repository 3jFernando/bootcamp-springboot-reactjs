import { BtnBasic } from "@/components/shared/BtnBasic"
import { Loader2Icon, PlusIcon } from "lucide-react"

interface TProduct {
    id: string
    name: string
}

interface TProps {
    products: TProduct[]
    onAssignProduct: (productId: string) => void,
    isLoadingAssign: boolean
}

export default function ProductsList({ products, onAssignProduct, isLoadingAssign }: TProps) {
    return (
        <div>
            {products.map((product: TProduct) => (
                <div key={product.id} className="shadow-sm mb-1 rounded-md flex justify-between items-center gap-2 hover:bg-gray-100 p-2">
                    <p className="text-sm">{product.name}</p>
                    <BtnBasic variant="outline" onClick={() => onAssignProduct(product.id)} disabled={isLoadingAssign} >
                        {isLoadingAssign ? <Loader2Icon className="animate-spin" size={10} /> : <PlusIcon size={10} />}
                        <span className="text-xs">Asignar</span>
                    </BtnBasic>
                </div>
            ))}
        </div>
    )
}