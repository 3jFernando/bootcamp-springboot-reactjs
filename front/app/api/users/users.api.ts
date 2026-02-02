import { api } from '../api.auth-service'

import { IUser } from '@/contracts/users.interface'

export const getUsers = () => api.get('/users')
export const getUserById = (id: number) => api.get(`/users/${id}`)
export const createUser = (user: IUser) => api.post('/users', user)
export const updateUser = (id: number, user: IUser) => api.put(`/users/${id}`, user)
export const deleteUser = (id: number) => api.delete(`/users/${id}`)