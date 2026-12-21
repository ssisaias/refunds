import ButtonIcon from "./button-icon";
import Text from "./text";
import Skeleton from "./skeleton";
import CaretLeftIcon from "../assets/icons/caret-left.svg?react";
import CaretRightIcon from "../assets/icons/caret-right.svg?react";
import type { PaginationMeta } from "../types/api";

interface PaginationProps {
  meta?: PaginationMeta;
  loading?: boolean;
  onPrevious: () => void;
  onNext: () => void;
}

export default function Pagination({
  meta,
  loading,
  onPrevious,
  onNext,
}: PaginationProps) {
  if (!meta && !loading) {
    return null;
  }

  return (
    <div className="flex items-center justify-center gap-2">
      <ButtonIcon
        icon={CaretLeftIcon}
        disabled={!meta?.previousPageUrl}
        onClick={onPrevious}
      />
      {loading || !meta ? (
        <Skeleton className="w-10 h-5" />
      ) : (
        <Text variant="paragraph-small" className="text-gray-200 min-w-10 text-center">
          {meta.currentPage}/{meta.lastPage}
        </Text>
      )}
      <ButtonIcon
        icon={CaretRightIcon}
        disabled={!meta?.nextPageUrl}
        onClick={onNext}
      />
    </div>
  );
}
