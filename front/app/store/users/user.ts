import { IUser } from '@/contracts/users.interface'
import { create } from 'zustand'

const userStore = create((set) => ({
  user: [],
  isLoading: true,
  isLoadingUpdate: false,
  isLoadingDelete: false,
  isLoadingCreate: false,
  setUser: (user: IUser) => set({ user }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
  setIsLoadingUpdate: (isLoadingUpdate: boolean) => set({ isLoadingUpdate }),
  setLoadingDelete: (isLoadingDelete: boolean) => set({ isLoadingDelete }),
  setLoadingCreate: (isLoadingCreate: boolean) => set({ isLoadingCreate }),
}))


export default userStore
