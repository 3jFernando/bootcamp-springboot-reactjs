import { TTenant } from '@/contracts/tenant.interface'
import { api } from '../api.soluquim_core-service'

export const getTenants = () => api.get('/tenants')
export const createTenant = (tenantName: string) => api.post('/tenants', {tenantName})
export const getTenantById = (id: string) => api.get(`/tenants/${id}`)
export const updateTenant = (id: string, tenant: TTenant) => api.patch(`/tenants/${id}`, tenant)
