import { 
    getUserById as getUserByIdApi, 
    updateUser as updateUserApi, 
    deleteUser as deleteUserApi,
    createUser as createUserApi 
} from "@/api/users/users.api"
import { IUser } from "@/contracts/users.interface"
import userStore from "@/store/users/user"
import { useUsers } from "./users"

export const useUser = () => {
    const { 
        user, setUser,
        isLoading, setIsLoading, 
        setIsLoadingUpdate, isLoadingUpdate, 
        isLoadingDelete, setLoadingDelete,
        isLoadingCreate, setLoadingCreate
    } = userStore()
    const { users, setUsers } = useUsers()

    const createUser = async (user: IUser) => {
        setLoadingCreate(true)
        setTimeout(async () => {
            try {
                const { data: response } = await createUserApi(user)
                setUsers(response)
            } catch (e) {
                // ERROR
            } finally {
                setLoadingCreate(false)
            }
        }, 500)
    } 

    const getUserById = async (id: number) => {
        try {
            const { data: response } = await getUserByIdApi(id)
            setUser(response)
        } catch (e) {
            // ERROR
        } finally {
            setIsLoading(false)
        }
    }

    const updateUser = async (id: number, user: IUser) => {
        setIsLoadingUpdate(true)
        try {
            const { data: response } = await updateUserApi(id, user)
            setUser(response)
        } catch (e) {
            // ERROR
            throw e
        } finally {
            setIsLoadingUpdate(false)
        }
    }

    const deleteUser = async (id: number) => {
        setLoadingDelete(true)
        try {
            await deleteUserApi(id)
            setUsers(users.filter((user: IUser) => user.id !== id))
            
        } catch (e) {
            // ERROR
            throw e
        } finally {
            setLoadingDelete(false)
        }
    }

    return { 
        user, isLoading, 
        getUserById, 
        updateUser, 
        deleteUser, 
        createUser,
        isLoadingUpdate, 
        isLoadingDelete, 
        setLoadingDelete,
        isLoadingCreate
    }
}