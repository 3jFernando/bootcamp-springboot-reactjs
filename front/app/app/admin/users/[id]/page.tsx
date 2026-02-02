'use client'

import { IUser } from "@/contracts/users.interface";
import { AddressList } from "@/components/modules/users/AddressList";
import { FormUser } from "@/components/modules/users/Form";
import { useUser } from "@/hooks/users/user";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useParams } from 'next/navigation'
import { useEffect } from "react";
import { toast } from "sonner";

export default function UpdateUser() {

  const { id } = useParams<{ id: string }>()

  const { user, getUserById, updateUser, isLoading, isLoadingUpdate } = useUser()

  useEffect(() => {
    if (id) {
      getUserById(Number(id))
    }
  }, [id])

  const handleUpdateUser = (user: IUser) => {
    toast.promise(updateUser(Number(id), user), {
      loading: 'Updating user...',
      success: () => 'User updated successfully',
      error: 'Failed to update user'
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

      <div className="mt-2 flex flex-col w-full h-full justify-center items-center ">
        <FormUser action="UPDATE" user={user} onProcess={handleUpdateUser} isLoading={isLoading} isLoadingAction={isLoadingUpdate} />
        {/* <AddressList user={user} isLoading={isLoading} /> */}
      </div>

    </>
  );
}
