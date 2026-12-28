import type { TSelectOption } from "@/types";

export const findSelectedOption = (
  options: TSelectOption[],
  selectedId?: TSelectOption["id"],
) => options.find(({ id }) => id === selectedId) ?? null;
