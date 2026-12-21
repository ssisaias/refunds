import { type VariantProps, tv } from "tailwind-variants";
import React from "react";

export const cardVariants = tv({
  base: `
		rounded-2xl transition
	`,
  variants: {
    variant: {
      default: "border border-solid border-gray-300 bg-transparent",
      primary: "bg-gray-500",
    },
    size: {
      none: "",
      md: "p-6",
      lg: "p-10",
    },
  },
  defaultVariants: {
    size: "none",
    variant: "default",
  },
});

interface CardProps
  extends VariantProps<typeof cardVariants>,
    React.ComponentProps<"div"> {
  as?: keyof React.JSX.IntrinsicElements;
}

export default function Card({
  as = "div",
  size,
  variant,
  children,
  className,
  ...props
}: CardProps) {
  return React.createElement(
    as,
    {
      className: cardVariants({ size, variant, className }),
      ...props,
    },
    children,
  );
}
