
import { getUsers as getUsersApi, createUser as createUserApi } from "@/api/users/users.api"
import usersStore from "@/store/users/users"

export const useUsers = () => {
    const { users, isLoading, setUsers, setIsLoading } = usersStore()

    const getUsers = async () => {
        setTimeout(async () => {
            try {
                const { data: response } = await getUsersApi()
                setUsers(response)
            } catch (e) {
                // ERROR
            } finally {
                setIsLoading(false)
            }
        }, 500)
    }

    return { users, isLoading, getUsers, setUsers }
}