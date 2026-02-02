import { TProduct } from '@/contracts/product.type'
import { api } from '../api.soluquim_core-service'

export const getProducts = () => api.get('/products')
export const createProduct = (name: string) => api.post('/products', {name})
export const getProductById = (id: string) => api.get(`/products/${id}`)
export const updateProduct = (id: string, product: TProduct) => api.patch(`/products/${id}`, product)
export const assignProduct = (productId: string) => api.post(`/products-tenants`, { productId })
