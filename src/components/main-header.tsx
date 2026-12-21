import Container from "./container";
import { Link } from "react-router";
import cx from "classnames";
import Button from "./button";
import NavLink from "./nav-link";
import Text from "./text";

interface MainHeaderProps extends React.ComponentProps<typeof Container> {}

export default function MainHeader({ className, ...props }: MainHeaderProps) {
  return (
    <Container
      as="header"
      className={cx(
        "flex justify-between items-center gap-4 flex-wrap",
        className,
      )}
      {...props}
    >
      <Link to="/">
        <Text variant="heading-small" className="text-green-100">
          Refund
        </Text>
      </Link>

      <nav className="flex items-center">
        <NavLink to="/" end>
          Solicitações de reembolso
        </NavLink>
        <NavLink to="/componentes">Componentes</NavLink>
      </nav>

      <Button className="w-auto shrink-0 whitespace-nowrap">
        Nova solicitação
      </Button>
    </Container>
  );
}
