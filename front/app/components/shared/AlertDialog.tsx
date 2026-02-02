import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from "@/components/ui/alert-dialog"

interface IProps {
    title: string;
    description?: string;
    onConfirm?: () => void;
    onCancel?: () => void;
    open: boolean;
    loading?: boolean;
}

export function AlertDialogComponent({ title, description, onConfirm, onCancel, open, loading }: IProps) {
    return (
        <AlertDialog open={open}>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>{title}</AlertDialogTitle>
                    {description && <AlertDialogDescription>
                        {description}
                    </AlertDialogDescription>}
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel onClick={onCancel} disabled={loading}>Cancelar</AlertDialogCancel>
                    <AlertDialogAction onClick={onConfirm} disabled={loading}>{loading ? 'Procesando...' : 'Continuar'}</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
