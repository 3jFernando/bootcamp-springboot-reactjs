import { LogoApp } from "@/components/shared/LogoApp";
import { Loader } from "lucide-react";

export default function Loading() {
    return (
        <div className="flex items-center justify-center h-screen w-screen">
            <LogoApp />
            <div className="flex flex-col items-center justify-center">            
                <Loader />
                <p>Cargando...</p>
            </div>
        </div>
    )
}