'use client'

import Link from "next/link";

import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { LogOutIcon, MenuIcon } from "lucide-react"

import { useAuthStore } from "@/store/auth/auth";
import { BtnBasic } from "@/components/shared/BtnBasic";
import { DrawerTrigger } from "@/components/ui/drawer";
import { LogoApp } from "../shared/LogoApp";
import { useAuth } from "@/hooks/users/auth";

export const Navbar = ({ setOpen }: { setOpen: (open: boolean) => void }) => {

    const { token: isAuthenticated, user } = useAuthStore()
    const { onLogout } = useAuth()

    return (
        <div className="p-4 bg-white box-border shadow">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                        { isAuthenticated && <BtnBasic variant="outline" onClick={() => setOpen(true)} title="">
                            <MenuIcon />
                        </BtnBasic>}
                        <LogoApp />
                    </div>
                </div>
                {isAuthenticated && <nav className="flex items-center gap-4">
                    <Link href="/profile">
                        <div className="flex items-center gap-2 px-4 py-2 rounded-full hover:bg-gray-200">
                            <Avatar>
                                <AvatarImage src={user?.avatar || "https://github.com/shadcn.png"} />
                            </Avatar>
                            <span className="font-bold">{user?.name || "Profile"}</span>
                        </div>
                    </Link>                    
                    <BtnBasic 
                        variant="ghost"
                        onClick={() => onLogout()}
                    ><LogOutIcon /></BtnBasic>
                </nav>}
            </div>
        </div>
    );
}
