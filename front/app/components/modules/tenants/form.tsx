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
import { TTenant } from "@/contracts/tenant.interface"
import { Toggle } from "@/components/ui/toggle"
import { EyeIcon, EyeOffIcon, PlusIcon, SaveIcon } from "lucide-react"

const formSchema = z.object({
    id: z.string().optional(),
    status: z.string().optional(),
    tenantName: z
        .string()
        .min(5, "El nombre de la empresa debe tener al menos 5 caracteres.")
        .max(32, "El nombre de la empresa debe tener como máximo 32 caracteres.")
})

interface IProps {
    action?: string;
    onProcess?: (tenant: TTenant) => void;
    isLoading?: boolean;
    isLoadingAction?: boolean;
    tenant?: TTenant;
}

type FormValues = z.infer<typeof formSchema>

export function FormTenant({ tenant, action, onProcess, isLoading, isLoadingAction }: IProps) {

    const id = tenant?.tenantId

    const form = useForm({
        defaultValues: {
            tenantName: tenant?.dbName || "",
            status: tenant?.status || "DISABLED",
        } as FormValues,
        validators: {
            onSubmit: formSchema,
        },
        onSubmit: ({ value }: { value: FormValues }) => {
            onProcess && onProcess({
                tenantId: id,
                dbName: value.tenantName,
                status: value.status
            })
        },
    })

    return (
        <Card className="w-full sm:max-w-md">
            <CardHeader className="flex flex-row items-center gap-4">                
                <div>
                    <CardTitle>{action === "CREATE" ? "CREACIÓN DE EMPRESAS" : "ACTUALIZACIÓN DE EMPRESAS"}</CardTitle>
                    <CardDescription>
                        {action === "CREATE" ? "Agrega un nuevo tenant" : "Actualiza un tenant existente"}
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
                        <form.Field name="tenantName">
                            {(field: FieldApi<FormValues, "tenantName", undefined, undefined, string>) => {
                                const isInvalid =
                                    field.state.meta.isTouched && !field.state.meta.isValid
                                return (
                                    <Field data-invalid={isInvalid}>
                                        <FieldLabel htmlFor={field.name}>NIT / identificador</FieldLabel>
                                        <Input
                                            data-testid="tenantName"
                                            id={field.name}
                                            name={field.name}
                                            value={field.state.value}
                                            onBlur={field.handleBlur}
                                            onChange={(e) => field.handleChange(e.target.value)}
                                            aria-invalid={isInvalid}
                                            placeholder="Indique el identificador de la empresa"
                                            autoComplete="off"
                                            disabled={isLoading || action === "UPDATE"}
                                        />
                                        {isInvalid && (
                                            <FieldError errors={field.state.meta.errors} />
                                        )}
                                    </Field>
                                )
                            }}
                        </form.Field>
                        {action === "UPDATE" && (<form.Field name="status">
                            {(field: FieldApi<FormValues, "status", undefined, undefined, string>) => {
                                const isActive = field.state.value === "ACTIVE"
                                return (
                                    <Field>
                                        <FieldLabel htmlFor={field.name}>Estado de la empresa</FieldLabel>
                                        <Toggle
                                            id={field.name}
                                            pressed={isActive}
                                            onPressedChange={(pressed: boolean) =>
                                                field.handleChange(pressed ? "ACTIVE" : "DISABLED")
                                            }
                                            variant="outline"
                                            className="w-full justify-start gap-4"
                                        >
                                            {isActive ? (
                                                <EyeIcon className="text-blue-400" />
                                            ) : (
                                                <EyeOffIcon className="text-red-400" />
                                            )}
                                            <span className={isActive ? "text-blue-400" : "text-red-400"}>Empresa {isActive ? "Activa" : "Desactivada"}</span>
                                        </Toggle>
                                    </Field>
                                )
                            }}
                        </form.Field>)}
                    </FieldGroup>
                </form>
            </CardContent>
            <CardFooter>
                <Field orientation="horizontal">
                    <BtnBasic
                        data-testid="test-btn-submit"
                        disabled={isLoadingAction}
                        title={(isLoading || isLoadingAction) ? "Procesando..." : action === "CREATE" ? "Crear empresa" : "Actualizar empresa"}
                        onClick={() => form.handleSubmit()}>
                        { action === "UPDATE" ? <SaveIcon /> : <PlusIcon />}
                    </BtnBasic>
                </Field>
            </CardFooter>
        </Card>
    )
}