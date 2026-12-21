import Container from "./container";
import { Link } from "react-router";
import cx from "classnames";
import Button from "./button";
import NavLink from "./nav-link";
import Logo from "../assets/images/logo.svg?react";

interface MainHeaderProps extends React.ComponentProps<typeof Container> {
  onNewRefund: () => void;
}

export default function MainHeader({
  className,
  onNewRefund,
  ...props
}: MainHeaderProps) {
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
        <Logo className="h-8" />
      </Link>

      <div className="flex items-center gap-3">
        <NavLink to="/" end>
          Solicitações de reembolso
        </NavLink>
        <Button
          className="w-auto shrink-0 whitespace-nowrap"
          onClick={onNewRefund}
        >
          Nova solicitação
        </Button>
      </div>
    </Container>
  );
}
