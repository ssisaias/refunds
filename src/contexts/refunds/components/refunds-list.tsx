import { Link } from "react-router";
import Icon from "../../../components/icon";
import Text from "../../../components/text";
import Skeleton from "../../../components/skeleton";
import { categoryIcons } from "../helpers";
import { formatCurrency } from "../../../helpers/currency";
import type { RefundWithReceipt } from "../../../types/api";

interface RefundsListProps {
  refunds?: RefundWithReceipt[];
  loading?: boolean;
}

export default function RefundsList({ refunds, loading }: RefundsListProps) {
  if (loading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            key={`refund-loading-${index}`}
            className="flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <Skeleton className="w-10 h-10" rounded="lg" />
              <div className="flex flex-col gap-1">
                <Skeleton className="w-28 h-4" />
                <Skeleton className="w-20 h-3" />
              </div>
            </div>
            <Skeleton className="w-16 h-4" />
          </div>
        ))}
      </div>
    );
  }

  if (!refunds || refunds.length === 0) {
    return (
      <div className="flex justify-center py-10">
        <Text variant="paragraph-medium" className="text-gray-200">
          Nenhuma solicitação encontrada.
        </Text>
      </div>
    );
  }

  return (
    <ul className="flex flex-col">
      {refunds.map((refund) => {
        const category = categoryIcons[refund.category];

        return (
          <li key={refund.id}>
            <Link
              to={`/reembolsos/${refund.id}`}
              className="flex items-center justify-between gap-4 py-3 hover:bg-gray-400/60 rounded-lg px-1 transition"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-green-100/10 text-green-100 shrink-0">
                  <Icon svg={category.icon} className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <Text as="strong" variant="label-medium" className="block truncate">
                    {refund.title}
                  </Text>
                  <Text
                    variant="paragraph-small"
                    className="text-gray-200 block"
                  >
                    {category.label}
                  </Text>
                </div>
              </div>
              <div className="flex items-baseline gap-1 shrink-0">
                <Text variant="paragraph-small" className="text-gray-200">
                  R$
                </Text>
                <Text variant="label-medium">{formatCurrency(refund.value)}</Text>
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
