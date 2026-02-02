import { Button } from "../ui/button"

interface IProps {
    title?: string;
    onClick?: () => void;
    variant?: "default" | "outline" | "destructive" | "secondary" | "ghost" | "link";
    disabled?: boolean;
    loading?: boolean;
    children?: React.ReactNode;
    props?: React.ComponentProps<typeof Button>;
}

export const BtnBasic = ({ title, onClick, variant = "outline", disabled = false, loading = false, children, ...props }: IProps) => {
    return (
        <Button {...props} variant={variant} onClick={onClick} disabled={disabled || loading}>
            {children}
            {title}
        </Button>
    )
}