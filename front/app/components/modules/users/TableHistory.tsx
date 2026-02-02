'use client'

import { IUser } from "@/contracts/users.interface"
import { AlertDialogComponent } from "@/components/shared/AlertDialog"
import { TableComponent } from "@/components/shared/Table"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { useUser } from "@/hooks/users/user"
import { useUsers } from "@/hooks/users/users"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"
import { useAuth } from "@/hooks/users/auth"
import { Badge, UserIcon } from "lucide-react"

export const ListUsers = () => {

    const router = useRouter()

    const { users, isLoading } = useUsers()
    const [showDialog, setShowDialog] = useState({ status: false, item: {} as IUser })
    const { deleteUser, isLoadingDelete } = useUser()
    const { user: currentUserSession } = useAuth()

    const headers = [
        { key: "avatar", label: "Avatar" },
        { key: "name", label: "Nombre" },
        { key: "email", label: "Correo electrónico" },
        { key: "role", label: "Rol" },        
        { key: "status", label: "Estado" },
    ]
    const rows = users.map((user: IUser) => ({
        ...user,
        status: user.status ? 'Active' : 'Inactive',
        name: currentUserSession?.id === user.id ? <div className="flex items-center gap-1 text-orange-500 font-semibold"><UserIcon size={13} />{user.name}</div> : user.name,
        avatar: <Avatar>
            <AvatarImage src={user.avatar} />
            <AvatarFallback>
                <AvatarImage src="http://localhost:3000/vercel.svg" />
            </AvatarFallback>
        </Avatar>
    }))

    const btnDelete = (user: IUser): void => {
        setShowDialog({ status: true, item: user });
    }

    const confirmDelete = (): void => {
        toast.promise(deleteUser(Number(showDialog.item.id)), {
            loading: 'Deleting user...',
            success: () => {
                setShowDialog({ status: false, item: {} as IUser });
                return 'User deleted successfully'
            },
            error: 'Failed to delete user'
        })
    }
    const confirmDeleteCancel = (): void => setShowDialog({ status: false, item: {} as IUser });

    const btnUpdate = (user: IUser): void => router.push(`/admin/users/${user.id}`)

    return (
        <div>
            <AlertDialogComponent
                open={showDialog.status}
                title="Delete User"
                description={`Are you sure you want to delete this user ${showDialog.item.name}?`}
                onConfirm={confirmDelete}
                onCancel={confirmDeleteCancel}
                loading={isLoadingDelete}
            />
            <TableComponent headers={headers} rows={rows} isLoading={isLoading}
                onDelete={btnDelete}
                onEdit={btnUpdate}
            />
        </div>
    )
}