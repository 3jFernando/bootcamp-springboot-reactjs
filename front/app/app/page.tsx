import AuthGuard from "@/components/layout/AuthGuard";
import { Card } from "@/components/ui/card";
import { Building2Icon, ListTreeIcon, Users2Icon } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen items-start justify-center bg-zinc-50 font-sans dark:bg-black gap-4">

      <AuthGuard path="/admin/users" showNotFound={false}>
        <Link href="/admin/users">
          <Card className="p-4 flex flex-col items-center justify-center">
            <Users2Icon size={80} className="text-green-400" />
            <span className="font-bold text-2xl">USUARIOS</span>
            <p className="text-sm">Administración de usuarios</p>
          </Card>
        </Link>
      </AuthGuard>

      <AuthGuard path="/admin/tenants" showNotFound={false}>
        <Link href="/admin/tenants">
          <Card className="p-4 flex flex-col items-center justify-center">
            <Building2Icon size={80} className="text-green-400" />
            <span className="font-bold text-2xl">EMPRESAS</span>
            <p className="text-sm">Administración de empresas</p>
          </Card>
        </Link>
      </AuthGuard>

      <AuthGuard path="/admin/products" showNotFound={false}>
        <Link href="/admin/products">
          <Card className="p-4 flex flex-col items-center justify-center">
            <ListTreeIcon size={80} className="text-green-400" />
            <span className="font-bold text-2xl">PRODUCTOS</span>
            <p className="text-sm">Administración de productos</p>
          </Card>
        </Link>
      </AuthGuard>

      <AuthGuard path="/admin-tenant/products" showNotFound={false}>
        <Link href="/admin-tenant/products">
          <Card className="p-4 flex flex-col items-center justify-center">
            <ListTreeIcon size={80} className="text-green-400" />
            <span className="font-bold text-2xl">PRODUCTOS</span>
            <p className="text-sm">Administración de productos</p>
          </Card>
        </Link>
      </AuthGuard>

    </div>
  );
}
