import React from "react";
import Icon from "./icon";
import { tv, type VariantProps } from "tailwind-variants";
import SpinnerIcon from "../assets/icons/spinner.svg?react";

export const buttonIconVariants = tv({
  base: "inline-flex items-center justify-center cursor-pointer transition rounded-lg",
  variants: {
    variant: {
      primary: "bg-green-100 hover:bg-green-200 text-white",
      secondary: "bg-gray-200 hover:bg-gray-100 text-white",
      ghost: "bg-transparent hover:bg-gray-400 text-gray-200",
    },
    size: {
      md: "w-12 h-12 p-3",
    },
    disabled: {
      true: "opacity-50 pointer-events-none",
    },
    handling: {
      true: "pointer-events-none",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
    disabled: false,
    handling: false,
  },
});

export const buttonIconIconVariants = tv({
  base: "w-6 h-6",
});

interface ButtonIconProps
  extends VariantProps<typeof buttonIconVariants>,
    Omit<React.ComponentProps<"button">, "size" | "disabled"> {
  icon: React.ComponentProps<typeof Icon>["svg"];
  handling?: boolean;
}

export default function ButtonIcon({
  variant,
  size,
  disabled,
  className,
  icon,
  handling,
  type = "button",
  ...props
}: ButtonIconProps) {
  return (
    <button
      type={type}
      className={buttonIconVariants({
        variant,
        size,
        disabled,
        className,
        handling,
      })}
      disabled={disabled as boolean}
      {...props}
    >
      <Icon
        svg={handling ? SpinnerIcon : icon}
        animate={handling}
        className={buttonIconIconVariants()}
      />
    </button>
  );
}
