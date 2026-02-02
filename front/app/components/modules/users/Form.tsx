"use client"

import { useEffect } from "react"
import { useForm, type FieldApi } from "@tanstack/react-form"
import * as z from "zod"

import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import {
    Field,
    FieldError,
    FieldGroup,
    FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { BtnBasic } from "@/components/shared/BtnBasic"
import { useUser } from "@/hooks/users/user"
import { IUser } from "@/contracts/users.interface"
import { Avatar, AvatarImage } from "@/components/ui/avatar"
import { PlusIcon, SaveIcon } from "lucide-react"

const formSchema = z.object({
    name: z
        .string()
        .min(5, "Bug title must be at least 5 characters.")
        .max(32, "Bug title must be at most 32 characters."),
    email: z
        .email("Invalid email address."),
    avatar: z
        .url("Invalid URL.")
})

interface IProps {
    action?: string;
    user?: IUser;
    onProcess: (user: IUser) => void;
    isLoading: boolean;
    isLoadingAction: boolean;
}

type FormValues = z.infer<typeof formSchema>

export function FormUser({ action, user, onProcess, isLoading, isLoadingAction }: IProps) {

    const id = user?.id

    const form = useForm({
        defaultValues: {
            name: user?.name || "",
            email: user?.email || "",
            avatar: user?.avatar || "",
        } as FormValues,
        validators: {
            onSubmit: formSchema,
        },
        onSubmit: ({ value }: { value: FormValues }) => {
            const user: IUser = {
                id: Number(id),
                name: value.name,
                email: value.email,
                avatar: value.avatar,
            }
            onProcess(user)
        },
    })

    return (
        <Card className="w-full sm:max-w-md">
            <CardHeader className="flex flex-row items-center gap-4">
                <Avatar size="lg">
                    <AvatarImage src={user?.avatar} size="lg" />
                </Avatar>
                <div>
                    <CardTitle>{action === "UPDATE" ? `Actualizar Usuario ${id}` : "Crear Usuario"}</CardTitle>
                    <CardDescription>
                        Actualiza o crea un nuevo usuario.
                    </CardDescription>
                </div>
            </CardHeader>
            <CardContent>
                <form
                    id="bug-report-form"
                    onSubmit={(e) => {
                        e.preventDefault()
                        form.handleSubmit()
                    }}
                >
                    <FieldGroup>
                        <form.Field name="name">
                            {(field: FieldApi<FormValues, "name", undefined, undefined, string>) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Nombre</FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            aria-invalid={isInvalid}
                                            placeholder="Ingrese su nombre"
                                            autoComplete="off"
                                        />
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                )
                            }}
                        </form.Field>
                        <form.Field name="email">
                            {(field: FieldApi<FormValues, "email", undefined, undefined, string>) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Correo electrónico</FieldLabel>
                                        <Input
                                            id={field.name}
                                            type="email"
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            aria-invalid={isInvalid}
                                            placeholder="Ingrese su correo electrónico"
                                            autoComplete="off"
                                        />
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                )
                            }}
                        </form.Field>
                        <form.Field name="avatar">
                            {(field: FieldApi<FormValues, "avatar", undefined, undefined, string>) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Link de la foto</FieldLabel>
                                        <Input
                                            id={field.name}
                                            type="text"
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            aria-invalid={isInvalid}
                                            placeholder="Ingrese el link de la foto"
                                            autoComplete="off"
                                        />
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                )
                            }}
                        </form.Field>
                    </FieldGroup>
                </form>
            </CardContent>
            <CardFooter>
                <Field orientation="horizontal">
                    <BtnBasic
                        disabled={isLoadingAction}
                        title={(isLoading || isLoadingAction) ? "Cargando..." : (action === "UPDATE" ? "Actualizar" : "Crear")}
                        onClick={() => form.handleSubmit()}>
                        { action === "UPDATE" ? <SaveIcon /> : <PlusIcon />}
                    </BtnBasic>
                </Field>
            </CardFooter>
        </Card>
    )
}