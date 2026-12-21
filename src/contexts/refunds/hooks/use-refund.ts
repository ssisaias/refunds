import { toast } from "sonner";
import { api, fetcher } from "../../../helpers/api";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import type {
  RefundCreate,
  RefundDelete,
  RefundReceiptShow,
  RefundShow,
} from "../../../types/api";
import { useState } from "react";
import type { RefundCategory } from "../models/refund";
import React from "react";

interface CreateRefundPayload {
  title: string;
  category: RefundCategory;
  value: number;
  receipt: string;
}

export default function useRefund(id?: string) {
  const queryClient = useQueryClient();
  const [isDeleting, setIsDeleting] = useState(false);
  const [isOpeningReceipt, setIsOpeningReceipt] = useState(false);

  async function createRefund(payload: CreateRefundPayload) {
    try {
      const { data } = await api.post<RefundCreate>("/refunds", payload);

      queryClient.invalidateQueries({ queryKey: ["refunds"] });

      return data;
    } catch (error) {
      toast.error("Erro ao criar solicitação de reembolso");
      throw error;
    }
  }

  async function deleteRefund(refundId: string) {
    try {
      setIsDeleting(true);
      const { data } = await api.delete<RefundDelete>(`/refunds/${refundId}`);

      queryClient.invalidateQueries({ queryKey: ["refunds"] });
      toast.success("Solicitação de reembolso excluída com sucesso");

      return data;
    } catch (error) {
      toast.error("Erro ao deletar solicitação de reembolso");
      throw error;
    } finally {
      setIsDeleting(false);
    }
  }

  async function openReceipt(receiptId: string) {
    try {
      setIsOpeningReceipt(true);
      const { data } = await api.get<RefundReceiptShow>(
        `/receipts/download/${receiptId}`,
      );

      window.open(`${import.meta.env.VITE_API_URL}${data.url}`, "_blank");
    } catch (error) {
      toast.error("Erro ao buscar comprovante do reembolso.");
      throw error;
    } finally {
      setIsOpeningReceipt(false);
    }
  }

  const { data, isLoading, isError } = useQuery<RefundShow>({
    queryKey: ["refund", id],
    queryFn: () => fetcher(`/refunds/${id}`),
    enabled: !!id,
  });

  React.useEffect(() => {
    if (isError) {
      toast.error("Erro ao carregar solicitação de reembolso");
    }
  }, [isError]);

  return {
    createRefund,
    deleteRefund,
    openReceipt,
    isDeleting,
    isOpeningReceipt,
    refund: data?.refund,
    isLoading,
  };
}
