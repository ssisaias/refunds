import { NavLink as RouterNavLink, type NavLinkProps } from "react-router";
import { tv } from "tailwind-variants";
import cx from "classnames";

export const navLinkVariants = tv({
  base: "py-3 px-5 text-sm font-semibold text-gray-200 hover:text-green-100 transition-colors",
  variants: {
    active: {
      true: "text-green-100",
    },
  },
});

export default function NavLink({ className, children, ...props }: NavLinkProps) {
  return (
    <RouterNavLink
      className={(state) =>
        cx(
          navLinkVariants({ active: state.isActive }),
          typeof className === "function" ? className(state) : className,
        )
      }
      {...props}
    >
      {children}
    </RouterNavLink>
  );
}
