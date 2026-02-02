import { ITenant } from '@/contracts/tenants.interface'
import { create } from 'zustand'

const tenantsStore = create((set) => ({
  tenants: [],
  isLoading: true,
  setTenants: (tenants: ITenant[]) => set({ tenants }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
}))


export default tenantsStore
