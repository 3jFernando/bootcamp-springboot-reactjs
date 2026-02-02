import { TProduct } from '@/contracts/product.type'
import { create } from 'zustand'

const productsStore = create((set) => ({
  products: [],
  isLoading: true,
  setProducts: (products: TProduct[]) => set({ products }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
}))


export default productsStore
