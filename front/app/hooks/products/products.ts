
import { getProducts as getProductsApi } from "@/api/products/products.api"
import productsStore from "@/store/products/products"

export const useProducts = () => {
    const { products, isLoading, setProducts, setIsLoading } = productsStore()

    const getProducts = async () => {
        setTimeout(async () => {
            try {
                const { data: response } = await getProductsApi()
                setProducts(response.data)
            } finally {
                setIsLoading(false)
            }
        }, 500)
    }

    return { products, isLoading, getProducts, setProducts }
}