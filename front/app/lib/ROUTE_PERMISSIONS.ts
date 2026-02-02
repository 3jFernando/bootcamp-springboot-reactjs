export const ROUTE_PERMISSIONS: Record<string, string[]> = {

    // ADMINISTRADORES
    "/admin/tenants": ["TENANTS"],
    "/admin/users": ["USERS"],
    "/admin/products": ["PRODUCTS"],
    
    // PARA EMPRESAS
    "/admin-tenant/products": ["TENANTS_PRODUCTS"],
    "/admin-tenant/locations": ["TENANTS_LOCATIONS"],

}