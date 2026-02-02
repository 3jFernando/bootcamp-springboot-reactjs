import { api } from '../api.auth-service'

import { IUserLogin, IUserRegister } from '@/contracts/users.interface'

export const login = (user: IUserLogin) => api.post('/auth/login', user)
export const register = (user: IUserRegister) => api.post('/auth/register', user)
