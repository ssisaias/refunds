import { tv, type VariantProps } from "tailwind-variants";
import Icon from "./icon";
import Text from "./text";
import type { ComponentProps, ReactNode } from "react";

export const inputTextContainerVariants = tv({
  base: "flex flex-col gap-2 w-full group",
});

export const inputTextLabelVariants = tv({
  base: "text-2xs uppercase text-gray-200 transition-all group-focus-within:text-green-100 group-focus-within:font-bold",
});

export const inputTextWrapperVariants = tv({
  base: `
    border border-solid border-gray-300 bg-transparent
    rounded-lg flex items-center gap-3
    transition-all
    focus-within:border-green-100
  `,
  variants: {
    size: {
      md: "h-12 py-4 px-4",
    },
    disabled: {
      true: "pointer-events-none bg-gray-500",
    },
  },
  defaultVariants: {
    size: "md",
    disabled: false,
  },
});

export const inputTextVariants = tv({
  base: `
    bg-transparent outline-none placeholder:text-gray-200
    text-gray-100 text-sm flex-1 caret-green-100
    disabled:cursor-default
  `,
});

export const inputTextIconVariants = tv({
  base: "text-gray-200",
  variants: {
    size: {
      md: "w-5 h-5",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

interface InputTextProps
  extends
    VariantProps<typeof inputTextWrapperVariants>,
    Omit<ComponentProps<"input">, "size" | "disabled"> {
  icon?: ComponentProps<typeof Icon>["svg"];
  label?: ReactNode;
  error?: ReactNode;
}

export default function InputText({
  size,
  disabled,
  className,
  icon,
  label,
  error,
  ...props
}: InputTextProps) {
  return (
    <label className={inputTextContainerVariants({ className })}>
      {label && <span className={inputTextLabelVariants()}>{label}</span>}
      <div className={inputTextWrapperVariants({ size, disabled })}>
        {icon && (
          <Icon svg={icon} className={inputTextIconVariants({ size })} />
        )}
        <input
          className={inputTextVariants()}
          disabled={disabled as boolean}
          {...props}
        />
      </div>
      {error && (
        <Text variant="label-small" className="text-gray-200">
          {error}
        </Text>
      )}
    </label>
  );
}
