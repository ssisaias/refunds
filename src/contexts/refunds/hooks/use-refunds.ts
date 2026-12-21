import { useQuery } from "@tanstack/react-query";
import { createSerializer, parseAsString, useQueryState } from "nuqs";
import { fetcher } from "../../../helpers/api";
import type { RefundIndex } from "../../../types/api";
import { toast } from "sonner";
import React from "react";

const toSearchParams = createSerializer({
  q: parseAsString,
  page: parseAsString,
});

export default function useRefunds() {
  const [q, setQ] = useQueryState("q");
  const [page, setPage] = useQueryState("page");

  const { data, isLoading, isError } = useQuery<RefundIndex>({
    queryKey: ["refunds", { q, page }],
    queryFn: () =>
      fetcher(`/refunds${toSearchParams({ q, page: page ?? "1" })}`),
  });

  React.useEffect(() => {
    if (isError) {
      toast.error("Erro ao carregar solicitações de reembolso");
    }
  }, [isError]);

  return {
    refunds: data?.refunds,
    isLoadingRefunds: isLoading,
    filters: {
      q,
      setQ,
      page,
      setPage,
    },
  };
}
