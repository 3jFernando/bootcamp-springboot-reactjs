
import { getAssignedProducts as getAssignedProductsApi } from "@/api/products-tenants/products-tenants.api"
import productsTenantStore from "@/store/products-tenants/products-tenants"

export const useProducts = () => {
    const { assignedProducts, isLoading, setAssignedProducts, setIsLoading } = productsTenantStore()

    const getAssignedProducts = async () => {
        setTimeout(async () => {
            try {
                const { data: response } = await getAssignedProductsApi()
                setAssignedProducts(response.data)
            } finally {
                setIsLoading(false)
            }
        }, 500)
    }

    return { assignedProducts, isLoading, getAssignedProducts }
}