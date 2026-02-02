import { TProduct } from '@/contracts/product.type'
import { create } from 'zustand'

const useProductStore = create((set) => ({
  product: [],
  isLoadingCreate: false,
  setProduct: (product: TProduct) => set({ product }),
  setIsLoadingCreate: (isLoadingCreate: boolean) => set({ isLoadingCreate }),
  isLoadingUpdate: false,
  setIsLoadingUpdate: (isLoadingUpdate: boolean) => set({ isLoadingUpdate }),
  isLoading: false,
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
  isLoadingAssign: false,
  setIsLoadingAssign: (isLoadingAssign: boolean) => set({ isLoadingAssign }),
}))


export default useProductStore
