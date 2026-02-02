'use client'

import { ListUsers } from "@/components/modules/users/TableHistory";
import { SelectComponent } from "@/components/shared/Select";
import { Button } from "@/components/ui/button"
import { useUsers } from "@/hooks/users/users";
import { PlusCircleIcon, Users2Icon } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function User() {

  const { getUsers, users } = useUsers()

  useEffect(() => {
    getUsers()
  }, [])

  return (
    <>

      <div className="flex gap-4 items-center justify-between p-4 bg-background text-foreground">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Users2Icon />
          Usuarios <small>({users.length})</small>
        </h1>
        <div className="flex gap-4">
          <Link href="/admin/users/new-user">
            <Button variant="outline"><PlusCircleIcon /> Nuevo Usuario</Button>
          </Link>
        </div>
      </div>

      <div className="mt-2">
        <ListUsers />
      </div>

    </>
  );
}
