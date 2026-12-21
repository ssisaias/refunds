import { useOutletContext } from "react-router";
import Container from "../components/container";
import Card from "../components/card";
import Text from "../components/text";
import Button from "../components/button";
import Icon from "../components/icon";
import CheckCircleIcon from "../assets/icons/check-circle.svg?react";

interface LayoutContext {
  openNewRefund: () => void;
}

export default function PageConfirmation() {
  const { openNewRefund } = useOutletContext<LayoutContext>();

  return (
    <Container className="flex justify-center">
      <Card
        variant="primary"
        size="lg"
        className="w-full max-w-lg flex flex-col items-center text-center gap-4"
      >
        <Icon svg={CheckCircleIcon} className="w-12 h-12 text-green-100" />
        <Text as="h1" variant="heading-large">
          Solicitação enviada!
        </Text>
        <Text variant="paragraph-medium" className="text-gray-200">
          Agora é apenas aguardar! Sua solicitação será analisada e, em breve, o
          setor financeiro irá entrar em contato com você.
        </Text>
        <Button className="w-full mt-4" onClick={openNewRefund}>
          Nova solicitação
        </Button>
      </Card>
    </Container>
  );
}
