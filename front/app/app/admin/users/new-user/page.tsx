'use client'

import { IUser } from "@/contracts/users.interface";
import { FormUser } from "@/components/modules/users/Form";
import { useUser } from "@/hooks/users/user";

import Link from "next/link";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";

export default function NewUser() {

  const { isLoadingCreate, createUser } = useUser()
  const router = useRouter()

  const handleCreateUser = (user: IUser) => {
    toast.promise(createUser(user), {
      loading: 'Creando usuario...',
      success: () => {
        router.push("/admin/users")
        return 'Usuario creado exitosamente'
      },
      error: 'Error al crear usuario'
    });
  }

  return (
    <>

      <div className="flex items-center mb-2 bg-background text-foreground">
        <Link href="/admin/users" className="flex items-center gap-2">
          <ChevronLeft />
          Cancelar
        </Link>
      </div>

      <div className="mt-2 flex items-center justify-center">
        <FormUser action="CREATE" onProcess={handleCreateUser} isLoading={isLoadingCreate} isLoadingAction={isLoadingCreate} />
      </div>

    </>
  );
}
