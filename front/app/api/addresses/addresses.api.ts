import { api } from '../api.auth-service'

import { IAddress } from '@/contracts/addresses.interface'

export const getAddresses = () => api.get('/addresses')
export const getAddressById = (id: number) => api.get(`/addresses/${id}`)
export const createAddress = (address: IAddress) => api.post('/addresses', address)