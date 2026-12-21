import Container from "../components/container";
import Card from "../components/card";
import Text from "../components/text";
import Pagination from "../components/pagination";
import RefundsSearch from "../contexts/refunds/components/refunds-search";
import RefundsList from "../contexts/refunds/components/refunds-list";
import useRefunds from "../contexts/refunds/hooks/use-refunds";

export default function PageHome() {
  const { refunds, isLoadingRefunds, filters } = useRefunds();
  const currentPage = Number(filters.page ?? 1);

  return (
    <Container>
      <Card variant="primary" size="lg">
        <Text as="h1" variant="heading-large" className="mb-6">
          Solicitações
        </Text>

        <RefundsSearch />

        <div className="mt-6 mb-8">
          <RefundsList refunds={refunds?.data} loading={isLoadingRefunds} />
        </div>

        <Pagination
          meta={refunds?.meta}
          loading={isLoadingRefunds}
          onPrevious={() => filters.setPage(String(Math.max(currentPage - 1, 1)))}
          onNext={() => filters.setPage(String(currentPage + 1))}
        />
      </Card>
    </Container>
  );
}
