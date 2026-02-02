'use client'

import FormLogin from "@/components/auth/login";
import { useAuth } from "@/hooks/users/auth";
import { IUserLogin } from "../../contracts/users.interface";
import { toast } from "sonner";

export default function Login() {

  const { login, loadingLogin } = useAuth()

  const handleLogin = (user: IUserLogin) => {    
    toast.promise(login(user), {
      loading: 'Iniciando sesión...',
      success: async () => {
        await login(user)
        return 'Bienvenido a Soluquim'
      },
      error: (error) => error?.message
    })
  }

  return (
    <>

      <div className="flex items-center justify-center h-100">
        <FormLogin onProcess={handleLogin} loading={loadingLogin} />
      </div>

    </>
  );
}
