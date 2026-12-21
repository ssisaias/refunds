export const REFUND_CATEGORIES = [
  "food",
  "hosting",
  "transport",
  "services",
  "other",
] as const;

export type RefundCategory = (typeof REFUND_CATEGORIES)[number];

export type Refund = {
  id: string;
  title: string;
  category: RefundCategory;
  value: number;
};
