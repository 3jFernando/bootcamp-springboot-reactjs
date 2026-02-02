
import { getTenants as getTenantsApi } from "@/api/tenants/tenants.api"
import tenantsStore from "@/store/tenants/tenants"

export const useTenants = () => {
    const { tenants, isLoading, setTenants, setIsLoading } = tenantsStore()

    const getTenants = async () => {
        setTimeout(async () => {
            try {
                const { data: response } = await getTenantsApi()            
                setTenants(response.data)
            } finally {
                setIsLoading(false)
            }
        }, 500)
    }

    return { tenants, isLoading, getTenants, setTenants }
}