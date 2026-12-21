import { z } from "zod";
import { parseCurrency } from "../../helpers/currency";
import { receiptNewFormSchema } from "../receipts/schemas";
import { REFUND_CATEGORIES } from "./models/refund";

export const refundNewFormSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, { message: "Informe um nome." })
      .max(255, { message: "O nome deve ter no máximo 255 caracteres." }),
    category: z.enum(REFUND_CATEGORIES, {
      message: "Informe uma categoria.",
    }),
    value: z
      .string()
      .min(1, { message: "Informe um valor." })
      .refine((value) => parseCurrency(value) > 0, {
        message: "Informe um valor positivo.",
      }),
  })
  .and(receiptNewFormSchema);

export type RefundNewFormSchema = z.infer<typeof refundNewFormSchema>;
