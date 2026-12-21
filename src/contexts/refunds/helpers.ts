import type { ComponentProps, FC } from "react";
import BedIcon from "../../assets/icons/bed.svg?react";
import CarIcon from "../../assets/icons/car.svg?react";
import ForkKnifeIcon from "../../assets/icons/fork-knife.svg?react";
import ReceiptIcon from "../../assets/icons/receipt.svg?react";
import WrenchIcon from "../../assets/icons/wrench.svg?react";
import type { RefundCategory } from "./models/refund";

export const categoryIcons: Record<
  RefundCategory,
  {
    icon: FC<ComponentProps<"svg">>;
    label: string;
  }
> = {
  food: {
    icon: ForkKnifeIcon,
    label: "Alimentação",
  },
  hosting: {
    icon: BedIcon,
    label: "Hospedagem",
  },
  transport: {
    icon: CarIcon,
    label: "Transporte",
  },
  services: {
    icon: WrenchIcon,
    label: "Serviços",
  },
  other: {
    icon: ReceiptIcon,
    label: "Outros",
  },
};

export const categoryOptions = Object.entries(categoryIcons).map(
  ([value, category]) => ({
    value,
    label: category.label,
  }),
);
