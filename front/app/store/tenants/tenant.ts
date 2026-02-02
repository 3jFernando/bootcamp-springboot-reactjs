import { ITenant } from '@/contracts/tenants.interface'
import { create } from 'zustand'

const useTenantStore = create((set) => ({
  tenant: [],
  isLoadingCreate: false,
  setTenant: (tenant: ITenant) => set({ tenant }),
  setIsLoadingCreate: (isLoadingCreate: boolean) => set({ isLoadingCreate }),
  isLoadingUpdate: false,
  setIsLoadingUpdate: (isLoadingUpdate: boolean) => set({ isLoadingUpdate }),
  isLoading: false,
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
}))


export default useTenantStore
