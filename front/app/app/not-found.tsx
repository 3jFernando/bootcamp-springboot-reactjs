'use client'

import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { HomeIcon } from "lucide-react";

export default function NotFound() {

    return (
        <>
            <Navbar setOpen={() => { }} />
            <div className="flex items-center justify-center bg-red-300 h-[100pt]" >
                <p className="text-4xl text-white font-bold">404 - La página que buscas no existe</p>
            </div>
            <div className="flex flex-col items-center justify-center mt-8">

                <p>Lo sentimos, la página que buscas no existe o ha sido movida.</p>
                <Link href="/" className="mt-4 text-blue-500 font-bold flex items-center">
                    <HomeIcon className="mr-2" />
                    Volver al inicio
                </Link>
            </div>
        </>
    );
}
