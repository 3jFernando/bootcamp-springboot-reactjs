
import { ROUTE_PERMISSIONS } from "@/lib/ROUTE_PERMISSIONS";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";

export function routesMiddleware(request: NextRequest) {
    
    const { pathname } = request.nextUrl;
    const userPermissions: string[] = JSON.parse(localStorage.getItem("auth") || "{}")?.state.user?.permissions || []

    // Ruta actual (o una base/dinamica -> /users/{id}) requiere permisos
    const requiredRoute = Object.keys(ROUTE_PERMISSIONS).find(route => pathname.startsWith(route))
    
    if (requiredRoute) {
        const requiredCodes = ROUTE_PERMISSIONS[requiredRoute]
        const hasPermission =requiredCodes.some(p => userPermissions.includes(p))

        if (!hasPermission) { // NO tiene permisos - ruta actual
            return NextResponse.redirect(new URL("/auth", request.url))
        }
    }

    return NextResponse.next();
}

export const config = {
  matcher: ['/((?!auth|api|_next/static|_next/image|favicon.ico).*)',],
};