import { 
    createProduct as createProductApi,
    getProductById as getProductByIdApi,
    updateProduct as updateProductApi,
    assignProduct as assignProductApi
} from "@/api/products/products.api"
import { TProduct } from "@/contracts/product.type"
import useProductStore from "@/store/products/product"

export const useProduct = () => {
    const {
        isLoadingCreate, setIsLoadingCreate,        
        isLoading, setIsLoading,
        product, setProduct,
        isLoadingUpdate, setIsLoadingUpdate,
        isLoadingAssign, setIsLoadingAssign
    } = useProductStore()

    const createProduct = async (name: string) => {
        setIsLoadingCreate(true)
        try {
            const { data: response }  = await createProductApi(name)
            return response
        } finally {
            setIsLoadingCreate(false)
        }
    } 

    const getProductById = async (id: string) => {
        setIsLoading(true)
        try {
            const { data: response } = await getProductByIdApi(id)
            setProduct(response.data)
            return response
        } finally {
            setIsLoading(false)
        }
    }

    const updateProduct = async (id: string, product: TProduct) => {
        setIsLoadingUpdate(true)
        try {
            const { data: response } = await updateProductApi(id, product)
            setProduct(response.data)
            return response
        } finally {
            setIsLoadingUpdate(false)
        }
    }

    const assignProduct = async (productId: string) => {
        setIsLoadingAssign(true)
        try {
            const { data: response } = await assignProductApi(productId)
            setProduct(response.data)
            return response
        } finally {
            setIsLoadingAssign(false)
        }
    }

    return { 
        createProduct,
        isLoadingCreate,        
        isLoading,
        product,
        setProduct,
        getProductById,
        updateProduct,
        isLoadingUpdate,
        assignProduct,
        isLoadingAssign
    }
}