import { 
    createTenant as createTenantApi,
    getTenantById as getTenantByIdApi,
    updateTenant as updateTenantApi
} from "@/api/tenants/tenants.api"
import { TTenant } from "@/contracts/tenant.interface"
import useTenantStore from "@/store/tenants/tenant"

export const useTenant = () => {
    const {
        isLoadingCreate, setIsLoadingCreate,        
        isLoading, setIsLoading,
        tenant, setTenant,
        isLoadingUpdate, setIsLoadingUpdate
    } = useTenantStore()

    const createTenant = async (tenantName: string) => {
        setIsLoadingCreate(true)
        try {
            const { data: response }  = await createTenantApi(tenantName)
            return response
        } finally {
            setIsLoadingCreate(false)
        }
    } 

    const getTenantById = async (id: string) => {
        setIsLoading(true)
        try {
            const { data: response } = await getTenantByIdApi(id)
            setTenant(response.data)
            return response
        } finally {
            setIsLoading(false)
        }
    }

    const updateTenant = async (id: string, tenant: TTenant) => {
        setIsLoadingUpdate(true)
        try {
            const { data: response } = await updateTenantApi(id, tenant)
            setTenant(response.data)
            return response
        } finally {
            setIsLoadingUpdate(false)
        }
    }

    return { 
        createTenant,
        isLoadingCreate,        
        isLoading,
        tenant,
        setTenant,
        getTenantById,
        updateTenant,
        isLoadingUpdate
    }
}