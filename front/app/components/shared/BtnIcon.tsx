import { Button } from "../ui/button"

interface IProps {
    child: React.ReactNode,
    action: () => void
}

export const BtnIcon = ({ child, action }: IProps) => {
    return (
        <Button variant="outline" size="icon" aria-label="Submit"
            onClick={action}
        >
            {child}
        </Button>
    )
}