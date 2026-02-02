import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface TProps {
    open: boolean,
    onOpenChange: (open: boolean) => void,
    title: string,
    description: string,
    children?: React.ReactNode,
    btnOkTitle?: string,
    onSubmit?: () => void
}

export function DialogComponent({ open, onOpenChange, title, description, children, btnOkTitle, onSubmit }: TProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <form>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>{ title }</DialogTitle>
            <DialogDescription>
              { description }
            </DialogDescription>
          </DialogHeader>
          
          <div className="no-scrollbar -mx-4 max-h-[50vh] overflow-y-auto px-4">{ children }</div>
          
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancelar</Button>
            </DialogClose>
            { btnOkTitle && <Button type="button" onClick={onSubmit}>{ btnOkTitle }</Button>}
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}
