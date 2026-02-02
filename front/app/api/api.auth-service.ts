import axios from 'axios'

import { useAuthStore } from "@/store/auth/auth";

export const api = axios.create({
    baseURL: 'http://localhost:8083',
    timeout: 5000,
    headers: {
        "Content-Type": "application/json",
        "accept-language": "es"
    }
});

api.interceptors.request.use(
    config => {
        const token = useAuthStore.getState().token
        if (token !== null) {
            config.headers['Authorization'] = `Bearer ${token}`
        }

        return config
    },
    error => {
        if (error.response?.status === 401) {
            useAuthStore.getState().logout() 
            window.location.href = '/auth'
        }

        return Promise.reject(error)
    }
);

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
                status: response.data.errorCode,
                message: response.data.errorMessage || "Error inesperado en el servidor",
                errors: response.data.details || null
            };

            return Promise.reject(serverError); 
        }

        return Promise.reject({ message: "No se pudo conectar con el servidor" });
    }
);