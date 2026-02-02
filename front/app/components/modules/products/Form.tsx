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
import { TProduct } from "@/contracts/product.type"
import { PlusIcon, SaveIcon } from "lucide-react"

const formSchema = z.object({
    id: z.string().optional(),
    name: z
        .string()
        .min(5, "El nombre de la empresa debe tener al menos 5 caracteres.")
        .max(32, "El nombre de la empresa debe tener como máximo 32 caracteres.")
})

interface IProps {
    action?: string;
    onProcess?: (product: TProduct) => void;
    isLoading?: boolean;
    isLoadingAction?: boolean;
    product?: TProduct;
}

type FormValues = z.infer<typeof formSchema>

export function FormProduct({ product, action, onProcess, isLoading, isLoadingAction }: IProps) {

    const id = product?.id

    const form = useForm({
        defaultValues: {
            name: product?.name || "",
        } as FormValues,
        validators: {
            onSubmit: formSchema,
        },
        onSubmit: ({ value }: { value: FormValues }) => {
            onProcess && onProcess({
                id: id,
                name: value.name
            })
        },
    })

    return (
        <Card className="w-full sm:max-w-md">
            <CardHeader className="flex flex-row items-center gap-4">                
                <div>
                    <CardTitle>{action === "CREATE" ? "CREACIÓN DE PRODUCTOS" : "ACTUALIZACIÓN DE PRODUCTOS"}</CardTitle>
                    <CardDescription>
                        {action === "CREATE" ? "Agrega un nuevo producto" : "Actualiza un producto existente"}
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
                                        <FieldLabel htmlFor={field.name}>Nombre del producto</FieldLabel>
                                        <Input
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            aria-invalid={isInvalid}
                                            placeholder="Indique el nombre del producto"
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
                        title={(isLoading || isLoadingAction) ? "Procesando..." : action === "CREATE" ? "Crear producto" : "Actualizar producto"}
                        onClick={() => form.handleSubmit()}>
                        { action === "UPDATE" ? <SaveIcon /> : <PlusIcon />}
                    </BtnBasic>
                </Field>
            </CardFooter>
        </Card>
    )
}