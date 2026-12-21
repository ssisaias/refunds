import React from "react";
import Icon from "./icon";
import { tv, type VariantProps } from "tailwind-variants";
import SpinnerIcon from "../assets/icons/spinner.svg?react";

export const buttonVariants = tv({
  base: "flex items-center justify-center cursor-pointer transition rounded-lg gap-2 font-bold text-sm",
  variants: {
    variant: {
      primary: "bg-green-100 hover:bg-green-200 text-white",
      secondary: "bg-gray-200 hover:bg-gray-100 text-white",
      destructive: "bg-gray-200 hover:bg-gray-100 text-white",
      ghost:
        "bg-transparent border border-transparent text-green-100 hover:border-green-200 hover:text-green-200",
    },
    size: {
      sm: "h-8 py-1 px-3",
      md: "h-12 py-4 px-5",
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

export const buttonTextVariants = tv({
  variants: {
    variant: {
      primary: "text-white",
      secondary: "text-white",
      destructive: "text-white",
      ghost: "text-green-100",
    },
    size: {
      sm: "text-sm",
      md: "text-sm",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

export const buttonIconVariants = tv({
  variants: {
    variant: {
      primary: "text-white",
      secondary: "text-white",
      destructive: "text-white",
      ghost: "text-green-100",
    },
    size: {
      sm: "w-4 h-4",
      md: "w-5 h-5",
    },
    handling: {
      true: "w-4 h-4",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

interface ButtonProps
  extends Omit<React.ComponentProps<"button">, "size" | "disabled">,
    VariantProps<typeof buttonVariants> {
  icon?: React.ComponentProps<typeof Icon>["svg"];
  handling?: boolean;
}

export default function Button({
  variant,
  size,
  disabled,
  className,
  children,
  handling,
  icon,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({
        variant,
        size,
        disabled,
        handling,
        className,
      })}
      disabled={disabled as boolean}
      {...props}
    >
      {children}
      {(icon || handling) && (
        <Icon
          svg={handling ? SpinnerIcon : icon!}
          animate={handling}
          className={buttonIconVariants({ variant, size, handling })}
        />
      )}
    </button>
  );
}
