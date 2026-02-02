import { IUser } from '@/contracts/users.interface'
import { create } from 'zustand'

const usersStore = create((set) => ({
  users: [],
  isLoading: true,
  setUsers: (users: IUser[]) => set({ users }),
  setIsLoading: (isLoading: boolean) => set({ isLoading }),
}))


export default usersStore
