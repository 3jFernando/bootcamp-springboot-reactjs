'use client'

import Link from "next/link";

import {
    Drawer,
    DrawerContent,
    DrawerFooter,
    DrawerHeader,
    DrawerTitle,
} from "@/components/ui/drawer"
import { useAuthStore } from "@/store/auth/auth";
import {  BuildingIcon, HomeIcon, ListIcon, LogOutIcon, MapPinIcon, UserIcon, Users2Icon } from "lucide-react";
import { BtnBasic } from "../shared/BtnBasic";
import { useAuth } from "@/hooks/users/auth";
import AuthGuard from "./AuthGuard";
import { Avatar, AvatarImage } from "../ui/avatar";
import { LogoApp } from "../shared/LogoApp";

type TProps = {
    isOpenDrawer: boolean,
    setOpen: (open: boolean) => void
}

export function DrawerWithSides({ isOpenDrawer, setOpen }: TProps) {

    const { token: isAuthenticated } = useAuthStore();
    const { onLogout, user } = useAuth()

    return (
        <div className="flex flex-wrap gap-2">
            <Drawer direction="left" open={isOpenDrawer} onOpenChange={setOpen}>
                <DrawerContent className="data-[vaul-drawer-direction=bottom]:max-h-[50vh] data-[vaul-drawer-direction=top]:max-h-[50vh]">
                    <DrawerHeader className="p-0">
                        <DrawerTitle className="bg-gray-100 p-3">
                            <LogoApp />
                            <hr className="my-2" />
                            <div>
                                <Link href="/profile" className="flex items-center gap-2 px-2 py-3 rounded bg-gray-100">
                                    <Avatar>
                                        <AvatarImage src="https://github.com/shadcn.png" alt="Profile" />
                                    </Avatar>
                                    <div>
                                        <span className="text-sm">{user?.name || "Profile"}</span>
                                        <span className="text-xs block font-normal">{user?.email}</span>
                                    </div>
                                </Link>
                            </div>
                        </DrawerTitle>
                    </DrawerHeader>
                    <div className="no-scrollbar overflow-y-auto px-4 mt-4">
                        {isAuthenticated &&
                            (
                                <div className="">
                                    <Link href="/" onClick={() => setOpen(false)}>
                                        <span className="flex gap-2 items-center py-3 p-2  hover:bg-gray-200 rounded-md font-bold text-gray-800 text-sm">
                                            <HomeIcon />
                                            INICIO
                                        </span>
                                    </Link>

                                    {/* ADMINISTRADORES */}
                                    <AuthGuard path="/admin/users" showNotFound={false}>
                                        <Link href="/admin/users" onClick={() => setOpen(false)}>
                                            <span className="flex gap-2 items-center py-3 p-2  hover:bg-gray-200 rounded-md font-bold text-gray-800 text-sm">
                                                <Users2Icon />
                                                USUARIOS
                                            </span>
                                        </Link>
                                    </AuthGuard>
                                    <AuthGuard path="/admin/tenants" showNotFound={false}>
                                        <Link href="/admin/tenants" onClick={() => setOpen(false)}>
                                            <span className="flex gap-2 items-center py-3 p-2  hover:bg-gray-200 rounded-md font-bold text-gray-800 text-sm">
                                                <BuildingIcon />
                                                EMPRESAS
                                            </span>
                                        </Link>
                                    </AuthGuard>
                                    <AuthGuard path="/admin/products" showNotFound={false}>
                                        <Link href="/admin/products" onClick={() => setOpen(false)}>
                                            <span className="flex gap-2 items-center py-3 p-2  hover:bg-gray-200 rounded-md font-bold text-gray-800 text-sm">
                                                <ListIcon />
                                                PRODUCTOS
                                            </span>
                                        </Link>
                                    </AuthGuard>

                                    {/* EMPRESAS */}
                                    <AuthGuard path="/admin-tenant/products" showNotFound={false}>
                                        <Link href="/admin-tenant/products" onClick={() => setOpen(false)}>
                                            <span className="flex gap-2 items-center py-3 p-2  hover:bg-gray-200 rounded-md font-bold text-gray-800 text-sm">
                                                <ListIcon />
                                                PRODUCTOS
                                            </span>
                                        </Link>
                                    </AuthGuard>

                                </div>
                            )
                        }
                    </div>
                    <DrawerFooter>
                        <BtnBasic
                            variant="outline"
                            onClick={() => onLogout()}
                        ><LogOutIcon /> Cerrar Sesión</BtnBasic>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        </div>
    )
}
