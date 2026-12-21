import * as SelectPrimitive from "@radix-ui/react-select";
import { tv } from "tailwind-variants";
import Icon from "./icon";
import Text from "./text";
import CaretDownIcon from "../assets/icons/caret-down.svg?react";
import CheckIcon from "../assets/icons/check.svg?react";
import type { ReactNode } from "react";

export const selectTriggerVariants = tv({
  base: `
    group flex flex-col gap-2 w-full outline-none
    text-gray-200
    data-[state=open]:text-green-100
    focus-within:text-green-100
    disabled:pointer-events-none
  `,
});

export const selectLabelVariants = tv({
  base: `
    text-2xs uppercase transition-all
    group-data-[state=open]:font-bold
    group-focus-within:font-bold
  `,
});

export const selectFieldVariants = tv({
  base: `
    flex items-center justify-between gap-3
    h-12 py-4 px-4 rounded-lg
    border border-solid border-gray-300 bg-transparent
    text-sm text-gray-100
    transition-all
    group-data-[state=open]:border-green-100
    group-focus-within:border-green-100
    data-[placeholder]:text-gray-200
    group-disabled:bg-gray-500
  `,
});

export const selectContentVariants = tv({
  base: `
    z-50 overflow-hidden rounded-lg
    border border-solid border-gray-300 bg-gray-500
    shadow-[0_2px_24px_0_rgba(0,0,0,0.08)]
    w-[var(--radix-select-trigger-width)]
  `,
});

export const selectItemVariants = tv({
  base: `
    flex items-center justify-between gap-3
    py-3 px-4 text-sm text-gray-100 cursor-pointer outline-none
    hover:bg-gray-400 focus:bg-gray-400
    data-[state=checked]:font-bold
  `,
});

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends SelectPrimitive.SelectProps {
  label?: ReactNode;
  placeholder?: string;
  options: SelectOption[];
  error?: ReactNode;
  className?: string;
}

export default function Select({
  label,
  placeholder = "Selecione",
  options,
  error,
  className,
  disabled,
  ...props
}: SelectProps) {
  return (
    <div className={className}>
      <SelectPrimitive.Root disabled={disabled} {...props}>
        <SelectPrimitive.Trigger
          className={selectTriggerVariants()}
          disabled={disabled}
        >
          {label && <span className={selectLabelVariants()}>{label}</span>}
          <div className={selectFieldVariants()}>
            <SelectPrimitive.Value placeholder={placeholder} />
            <SelectPrimitive.Icon asChild>
              <span className="inline-flex text-gray-200 transition group-data-[state=open]:rotate-180 group-data-[state=open]:text-green-100">
                <Icon svg={CaretDownIcon} className="w-5 h-5" />
              </span>
            </SelectPrimitive.Icon>
          </div>
        </SelectPrimitive.Trigger>

        <SelectPrimitive.Portal>
          <SelectPrimitive.Content
            position="popper"
            sideOffset={4}
            className={selectContentVariants()}
          >
            <SelectPrimitive.Viewport className="py-2">
              {options.map((option) => (
                <SelectPrimitive.Item
                  key={option.value}
                  value={option.value}
                  className={selectItemVariants()}
                >
                  <SelectPrimitive.ItemText>
                    {option.label}
                  </SelectPrimitive.ItemText>
                  <SelectPrimitive.ItemIndicator>
                    <Icon svg={CheckIcon} className="w-4 h-4 text-green-100" />
                  </SelectPrimitive.ItemIndicator>
                </SelectPrimitive.Item>
              ))}
            </SelectPrimitive.Viewport>
          </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
      </SelectPrimitive.Root>

      {error && (
        <Text variant="label-small" className="mt-2 text-gray-200">
          {error}
        </Text>
      )}
    </div>
  );
}
