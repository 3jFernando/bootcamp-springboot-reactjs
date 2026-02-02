import { api } from '../api.tenants-service'

export const getAssignedProducts = () => api.get(`/products/details`)
