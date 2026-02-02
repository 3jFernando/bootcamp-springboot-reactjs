'use client'

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import { useAuthStore } from "@/store/auth/auth"
import { Avatar, AvatarImage } from "@/components/ui/avatar"

export default function Profile() {

  const { user } = useAuthStore()

  return (
    <Card size="sm" className="mx-auto w-full max-w-sm">
      <CardHeader className="flex items-center gap-4">

        {
          user?.avatar ? (
            <img src={user.avatar} width={90} height={90} alt="Avatar" />
          ) : (
            <Avatar>
              <AvatarImage src="https://github.com/shadcn.png" />
            </Avatar>
          )
        }
        <div>
          <CardTitle>Profile</CardTitle>
          <CardDescription>
            {user?.role}
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <p className="font-bold">{user?.name}</p>
        <p>{user?.email}</p>
      </CardContent>
      <CardFooter>
        <p>
          {user?.addresses && user?.addresses?.map((address) => address.city).join(", ")}
          {user?.addresses?.length === 0 && "No addresses"}
        </p>
      </CardFooter>
    </Card>
  )
}
