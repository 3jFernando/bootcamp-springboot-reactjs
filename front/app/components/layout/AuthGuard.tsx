'use client'

import Loading from "@/app/feed/loading";
import NotFound from "@/app/not-found";
import { useAuth } from "@/hooks/users/auth";
import { ROUTE_PERMISSIONS } from "@/lib/ROUTE_PERMISSIONS";
import { notFound, usePathname } from "next/navigation";
import { useMemo } from "react";

type TProps = { 
    path?: keyof typeof ROUTE_PERMISSIONS, 
    permission?: string;
    children: React.ReactNode,
    showNotFound?: boolean
}

const AuthGuard = ({ path, permission, children, showNotFound = true }: TProps) => {
    const pathname = usePathname();
    const { permissions: userPermissions, token: isAuthenticated, loadingLogin: isLoading } = useAuth();

    const hasAccess = useMemo(() => {
        // 1. Si está cargando o es la página de auth, permitimos renderizar (el middleware ya protege el resto)
        if (isLoading || pathname === "/auth") return true;
        
        // 2. Si no está autenticado, no mostramos nada
        if (!isAuthenticated) return false;

        // 3. Lógica de permisos por Prop
        if (path) return ROUTE_PERMISSIONS[path]?.some(p => userPermissions.includes(p));
        if (permission) return userPermissions.includes(permission);

        // 4. Lógica por Pathname actual o Herencia (Longest matching prefix)
        const findPermissions = (path: string) => {
            const keys = Object.keys(ROUTE_PERMISSIONS).sort((a, b) => b.length - a.length);
            const parentKey = keys.find(key => path.startsWith(key));
            return parentKey ? ROUTE_PERMISSIONS[parentKey] : null;
        };

        const required = findPermissions(pathname);
        return !required || required.some(p => userPermissions.includes(p));
    }, [path, permission, pathname, userPermissions, isAuthenticated, isLoading]);

    // Si el middleware ya redirigió, aquí solo nos preocupamos por NO mostrar contenido prohibido
    if (isLoading) return Loading(); 
    if (!hasAccess) {
        return showNotFound ? <><NotFound /></> : null;
    }

    return <>{children}</>;
}

export default AuthGuard;
