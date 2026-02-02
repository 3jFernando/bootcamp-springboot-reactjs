import { login as loginApi, register as registerApi } from "@/api/auth/auth.api"
import { IUserLogin, IUserRegister } from "@/contracts/users.interface"
import { useAuthStore } from "@/store/auth/auth"

export const useAuth = () => {
    const { 
        token, setToken, 
        logout, 
        loadingLogin, setLoadingLogin, 
        loadingRegister, setLoadingRegister,
        user, setUser,
        permissions, setPermissions,
        setTenantId
    } = useAuthStore()

    const login = async (user: IUserLogin) => {
        setLoadingLogin(true)
        try {
            const { data: response } = await loginApi(user)
            
            setToken(response.token)
            setTenantId(response?.schemaName)
            setUser(response.userResponseDTO)
            setPermissions(response.permissions)

        } finally {
            setLoadingLogin(false)
        }
    }

    const register = async (user: IUserRegister) => {
        setLoadingRegister(true)
        try {
            const { data: response } = await registerApi(user)
            setUser(response)
        } finally {
            setLoadingRegister(false)
        }
    }

    const onLogout = () => {
        logout()
        window.location.href = "/auth"
    }

    return { token, loadingLogin, loadingRegister, login, register, onLogout, user, permissions }
}