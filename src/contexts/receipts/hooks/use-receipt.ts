import { toast } from "sonner";
import { api } from "../../../helpers/api";
import type { ReceiptCreate } from "../../../types/api";

export default function useReceipt() {
  async function createReceipt(file: File) {
    try {
      const formData = new FormData();
      formData.append("receiptFile", file);

      const { data } = await api.post<ReceiptCreate>("/receipts", formData);

      return data;
    } catch (error) {
      toast.error("Erro ao cadastrar comprovante.");
      throw error;
    }
  }

  return {
    createReceipt,
  };
}
