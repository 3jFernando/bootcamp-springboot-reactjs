import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { IUser } from "@/contracts/users.interface";

interface IAuthState {
    token: string | null;
    user: IUser | null;
    loadingLogin: boolean;
    loadingRegister: boolean;
    permissions: string[];
    tenantId: string | null;
    setPermissions: (perms: string[]) => void;
    setLoadingLogin: (loadingLogin: boolean) => void;
    setLoadingRegister: (loadingRegister: boolean) => void;
    setToken: (token: string) => void;
    setUser: (user: IUser) => void;
    setTenantId: (tenantId: string) => void;
    logout: () => void;
}

export const useAuthStore = create<IAuthState>()(
    persist(
        (set) => ({
            token: null,
            user : null,
            loadingLogin: false,
            loadingRegister: false,
            permissions: [], // Estado inicial vacío    
            tenantId: null,
            setPermissions: (perms: string[]) => set({ permissions: perms }),
            setUser: (user: IUser) => set({ user }),
            setLoadingLogin: (loadingLogin: boolean) => set({ loadingLogin }),
            setLoadingRegister: (loadingRegister: boolean) => set({ loadingRegister }),
            setToken: (token: string) => set({ token }),
            setTenantId: (tenantId: string) => set({ tenantId }),
            logout: () => set({ token: null, user: null, permissions: [], tenantId: null })
        }),
        {
            name: "auth",
            storage: createJSONStorage(() => localStorage),           
        }
    )
)