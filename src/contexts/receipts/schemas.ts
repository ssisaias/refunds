import { z } from "zod";

export const MAX_RECEIPT_FILE_SIZE_IN_MB = 2;
export const MAX_RECEIPT_FILE_SIZE_IN_BYTES =
  MAX_RECEIPT_FILE_SIZE_IN_MB * 1024 * 1024;
export const ACCEPTED_RECEIPT_EXTENSIONS = ["jpg", "jpeg", "png", "pdf"];

export const receiptNewFormSchema = z.object({
  file: z
    .custom<FileList>()
    .refine((files) => files?.length === 1, {
      message: "Informe um arquivo de comprovante.",
    })
    .refine(
      (files) => {
        const extension = files?.[0]?.name.split(".").pop()?.toLowerCase() || "";
        return ACCEPTED_RECEIPT_EXTENSIONS.includes(extension);
      },
      {
        message: "Formato inválido. Aceitos: jpg, jpeg, png ou pdf.",
      },
    )
    .refine((files) => (files?.[0]?.size || 0) <= MAX_RECEIPT_FILE_SIZE_IN_BYTES, {
      message: "O arquivo de comprovante deve ter no máximo 2MB.",
    }),
});

export type ReceiptNewFormSchema = z.infer<typeof receiptNewFormSchema>;
