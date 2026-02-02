import { TProductTenant } from '@/contracts/productTenant.type'
import { create } from 'zustand'

const productsTenantStore = create((set) => ({
  assignedProducts: [],
  isLoading: true,
  setAssignedProducts: (assignedProducts: TProductTenant[]) => set({ assignedProducts }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
}))


export default productsTenantStore
