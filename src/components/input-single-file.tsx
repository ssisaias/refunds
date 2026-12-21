import { tv } from "tailwind-variants";
import Text from "./text";
import CloudArrowUpIcon from "../assets/icons/cloud-arrow-up.svg?react";
import ButtonIcon from "./button-icon";
import { useWatch } from "react-hook-form";
import React from "react";

export const inputSingleFileVariants = tv({
  base: `
    flex items-center w-full h-12
    border border-solid border-gray-300
    rounded-lg overflow-hidden
    transition
    group-hover:border-green-100
  `,
});

interface InputSingleFileProps
  extends Omit<React.ComponentProps<"input">, "size"> {
  error?: React.ReactNode;
  label?: React.ReactNode;
  placeholder?: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  form: any;
  allowedExtensions: string[];
  maxFileSizeInMB: number;
}

export default function InputSingleFile({
  error,
  label,
  placeholder = "Nome do arquivo.pdf",
  form,
  allowedExtensions,
  maxFileSizeInMB,
  ...props
}: InputSingleFileProps) {
  const inputRef = React.useRef<HTMLInputElement | null>(null);
  const formValues = useWatch({ control: form.control });
  const name = props.name || "";
  const formFile: File | undefined = React.useMemo(
    () => formValues[name]?.[0],
    [formValues, name],
  );

  const { fileExtension, fileSize } = React.useMemo(
    () => ({
      fileExtension: formFile?.name?.split(".")?.pop()?.toLowerCase() || "",
      fileSize: formFile?.size || 0,
    }),
    [formFile],
  );

  const liveError = React.useMemo(() => {
    if (!formFile) {
      return null;
    }

    if (!allowedExtensions.includes(fileExtension)) {
      return "Formato inválido. Aceitos: jpg, jpeg, png ou pdf.";
    }

    if (fileSize > maxFileSizeInMB * 1024 * 1024) {
      return `O arquivo de comprovante deve ter no máximo ${maxFileSizeInMB}MB.`;
    }

    return null;
  }, [allowedExtensions, fileExtension, fileSize, formFile, maxFileSizeInMB]);

  const { ref, ...registerProps } = props as typeof props & {
    ref?: React.Ref<HTMLInputElement>;
  };

  return (
    <div className="flex flex-col gap-2 w-full">
      {label && (
        <span className="text-2xs uppercase text-gray-200">{label}</span>
      )}
      <div className="relative group">
        <input
          type="file"
          className="sr-only"
          {...registerProps}
          ref={(element) => {
            inputRef.current = element;
            if (typeof ref === "function") {
              ref(element);
            } else if (ref) {
              ref.current = element;
            }
          }}
        />
        <div className={inputSingleFileVariants()}>
          <button
            type="button"
            className="flex-1 h-full px-4 text-left text-sm text-gray-200 truncate"
            onClick={() => inputRef.current?.click()}
          >
            {formFile?.name || placeholder}
          </button>
          <ButtonIcon
            icon={CloudArrowUpIcon}
            className="rounded-none h-12 w-12"
            onClick={() => inputRef.current?.click()}
          />
        </div>
      </div>
      <div className="flex flex-col gap-1">
        {liveError && (
          <Text variant="label-small" className="text-gray-200">
            {liveError}
          </Text>
        )}
        {error && error !== liveError && (
          <Text variant="label-small" className="text-gray-200">
            {error}
          </Text>
        )}
      </div>
    </div>
  );
}
