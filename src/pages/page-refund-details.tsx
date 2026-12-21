import React from "react";
import { useNavigate, useParams } from "react-router";
import Container from "../components/container";
import Card from "../components/card";
import Text from "../components/text";
import InputText from "../components/input-text";
import Select from "../components/select";
import Button from "../components/button";
import Skeleton from "../components/skeleton";
import Icon from "../components/icon";
import ReceiptIcon from "../assets/icons/receipt.svg?react";
import { categoryOptions } from "../contexts/refunds/helpers";
import { formatCurrency } from "../helpers/currency";
import useRefund from "../contexts/refunds/hooks/use-refund";
import RefundDeleteDialog from "../contexts/refunds/components/refund-delete-dialog";

export default function PageRefundDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refund, isLoading, isDeleting, isOpeningReceipt, deleteRefund, openReceipt } =
    useRefund(id);
  const [isDeleteOpen, setIsDeleteOpen] = React.useState(false);

  async function handleDelete() {
    if (!refund) {
      return;
    }

    await deleteRefund(refund.id);
    setIsDeleteOpen(false);
    navigate("/");
  }

  return (
    <Container className="flex justify-center">
      <Card variant="primary" size="lg" className="w-full max-w-lg">
        <Text as="h1" variant="heading-large">
          Solicitação de reembolso
        </Text>
        <Text variant="paragraph-medium" className="text-gray-200 mt-1 mb-6">
          Dados da despesa para solicitar reembolso.
        </Text>

        {isLoading || !refund ? (
          <div className="flex flex-col gap-5">
            <Skeleton className="h-16" />
            <div className="grid grid-cols-[1fr_8.5rem] gap-4">
              <Skeleton className="h-16" />
              <Skeleton className="h-16" />
            </div>
            <Skeleton className="h-6 w-40 mx-auto" />
            <Skeleton className="h-12" />
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <InputText
              label="Nome da solicitação"
              value={refund.title}
              disabled
              readOnly
            />

            <div className="grid grid-cols-[1fr_8.5rem] gap-4">
              <Select
                label="Categoria"
                options={categoryOptions}
                value={refund.category}
                disabled
              />
              <InputText
                label="Valor"
                value={formatCurrency(refund.value)}
                disabled
                readOnly
              />
            </div>

            <button
              type="button"
              className="flex items-center justify-center gap-2 text-green-100 font-semibold text-sm hover:text-green-200 transition"
              onClick={() => openReceipt(refund.receipt.id)}
              disabled={isOpeningReceipt}
            >
              <Icon svg={ReceiptIcon} className="w-5 h-5" />
              {isOpeningReceipt ? "Abrindo comprovante..." : "Abrir comprovante"}
            </button>

            <Button className="w-full" onClick={() => setIsDeleteOpen(true)}>
              Excluir
            </Button>
          </div>
        )}
      </Card>

      <RefundDeleteDialog
        open={isDeleteOpen}
        onOpenChange={setIsDeleteOpen}
        onConfirm={handleDelete}
        confirming={isDeleting}
      />
    </Container>
  );
}
