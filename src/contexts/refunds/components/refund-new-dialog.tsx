import React from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router";
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogHeader,
} from "../../../components/dialog";
import Button from "../../../components/button";
import InputText from "../../../components/input-text";
import Select from "../../../components/select";
import InputSingleFile from "../../../components/input-single-file";
import { categoryOptions } from "../helpers";
import {
  refundNewFormSchema,
  type RefundNewFormSchema,
} from "../schemas";
import {
  ACCEPTED_RECEIPT_EXTENSIONS,
  MAX_RECEIPT_FILE_SIZE_IN_MB,
} from "../../receipts/schemas";
import useReceipt from "../../receipts/hooks/use-receipt";
import useRefund from "../hooks/use-refund";
import { parseCurrency } from "../../../helpers/currency";

interface RefundNewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export default function RefundNewDialog({
  open,
  onOpenChange,
}: RefundNewDialogProps) {
  const navigate = useNavigate();
  const { createReceipt } = useReceipt();
  const { createRefund } = useRefund();
  const [isSubmitting, setIsSubmitting] = React.useTransition();

  const form = useForm<RefundNewFormSchema>({
    resolver: zodResolver(refundNewFormSchema),
    defaultValues: {
      title: "",
      value: "",
    },
  });

  React.useEffect(() => {
    if (!open) {
      form.reset();
    }
  }, [open, form]);

  function handleSubmit(payload: RefundNewFormSchema) {
    setIsSubmitting(async () => {
      const { receipt } = await createReceipt(payload.file[0]);

      await createRefund({
        title: payload.title,
        category: payload.category,
        value: parseCurrency(payload.value),
        receipt: receipt.id,
      });

      onOpenChange(false);
      navigate("/confirmacao");
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <form onSubmit={form.handleSubmit(handleSubmit)}>
          <DialogHeader description="Dados da despesa para solicitar reembolso.">
            Nova solicitação de reembolso
          </DialogHeader>

          <DialogBody className="flex flex-col gap-5">
            <InputText
              label="Nome da solicitação"
              error={form.formState.errors.title?.message}
              {...form.register("title")}
            />

            <div className="grid grid-cols-[1fr_8.5rem] gap-4">
              <Controller
                control={form.control}
                name="category"
                render={({ field }) => (
                  <Select
                    label="Categoria"
                    options={categoryOptions}
                    value={field.value}
                    onValueChange={field.onChange}
                    error={form.formState.errors.category?.message}
                  />
                )}
              />
              <InputText
                label="Valor"
                placeholder="0,00"
                error={form.formState.errors.value?.message}
                {...form.register("value")}
              />
            </div>

            <InputSingleFile
              form={form}
              label="Comprovante"
              allowedExtensions={ACCEPTED_RECEIPT_EXTENSIONS}
              maxFileSizeInMB={MAX_RECEIPT_FILE_SIZE_IN_MB}
              accept=".jpg,.jpeg,.png,.pdf"
              error={form.formState.errors.file?.message}
              {...form.register("file")}
            />

            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting}
              handling={isSubmitting}
            >
              {isSubmitting ? "Enviando..." : "Enviar"}
            </Button>
          </DialogBody>
        </form>
      </DialogContent>
    </Dialog>
  );
}
