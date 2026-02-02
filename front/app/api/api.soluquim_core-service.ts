import axios from 'axios'

import { useAuthStore } from "@/store/auth/auth";

export const api = axios.create({
    baseURL: 'http://localhost:8084',
    timeout: 5000,
    headers: {
        "Content-Type": "application/json",
    }
});

api.interceptors.request.use(config => {
    const { token } = useAuthStore.getState()
    const { tenantId } = useAuthStore.getState()

    if (token !== null) config.headers['Authorization'] = `Bearer ${token}`
    if (tenantId !== null) config.headers['X-Tenant-Id'] = tenantId

    return config
})

api.interceptors.response.use(
    response => response,
    error => {
        const { response } = error;
        const authStore = useAuthStore.getState();

        if (response) {
            if (response.status === 401) { // Token expirado o inválido
                authStore.logout();
                window.location.href = '/auth';
                return Promise.reject(new Error("Sesión expirada"));
            }

            const serverError = { // Centralización del formato de error
                status: response.status,
                message: response.data?.message || "Error inesperado en el servidor",
                errors: response.data?.errors || null
            };

            return Promise.reject(serverError); 
        }

        return Promise.reject({ message: "No se pudo conectar con el servidor" });
    }
);