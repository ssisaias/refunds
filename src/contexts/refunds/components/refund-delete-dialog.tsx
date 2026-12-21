import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
} from "../../../components/dialog";
import Button from "../../../components/button";

interface RefundDeleteDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  confirming?: boolean;
}

export default function RefundDeleteDialog({
  open,
  onOpenChange,
  onConfirm,
  confirming,
}: RefundDeleteDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader description="Tem certeza que deseja excluir essa solicitação? Essa ação é irreversível.">
          Excluir solicitação
        </DialogHeader>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost">Cancelar</Button>
          </DialogClose>
          <Button
            onClick={onConfirm}
            disabled={confirming}
            handling={confirming}
          >
            {confirming ? "Excluindo..." : "Confirmar"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
