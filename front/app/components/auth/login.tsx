"use client"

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
import { IUserLogin } from "@/contracts/users.interface"

const formSchema = z.object({
    email: z.string(),
    password: z.string(),
})

interface IProps {
    action?: string;
    userLogin?: IUserLogin;
    onProcess: (userLogin: IUserLogin) => void;
    loading: boolean;
}

type FormValues = z.infer<typeof formSchema>

export default function FormLogin({ action, userLogin, onProcess, loading }: IProps) {

    const form = useForm({
        defaultValues: {
            email: userLogin?.email || "",
            password: userLogin?.password || "",
        } as FormValues,
        validators: {
            onSubmit: formSchema,
        },
        onSubmit: ({ value }: { value: FormValues }) => {
            const userLogin: IUserLogin = {                
                email: value.email,
                password: value.password,
            }
            onProcess(userLogin)
        },
    })

    return (
        <Card className="w-full sm:max-w-md">
            <CardHeader>
                <CardTitle>SOLUQUIM</CardTitle>
                <CardDescription>
                    Ingresar
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form
                    id="login-form"
                    onSubmit={(e) => {
                        e.preventDefault()
                        form.handleSubmit()
                    }}
                >
                    <FieldGroup>
                        <form.Field name="email">
                            {(field: FieldApi<FormValues, "email", undefined, undefined, string>) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Correo electrónico</FieldLabel>
                                        <Input
                                            data-testid="email"
                                            id={field.email}
                                            type="email"
                                            name={field.email}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            aria-invalid={isInvalid}
                                            placeholder="Correo electrónico"
                                            autoComplete="off"
                                        />
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                )
                            }}
                        </form.Field>
                        <form.Field name="password">
                            {(field: FieldApi<FormValues, "password", undefined, undefined, string>) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>Contraseña</FieldLabel>
                                        <Input
                                            data-testid="password"
                                            id={field.password}
                                            type="password"
                                            name={field.password}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            aria-invalid={isInvalid}
                                            placeholder="Contraseña"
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
                        disabled={loading}
                        title={loading ? "Loading..." : "Acceder"}
                        loading={loading}
                        onClick={() => form.handleSubmit()} />
                </Field>
            </CardFooter>
        </Card>
    )
}