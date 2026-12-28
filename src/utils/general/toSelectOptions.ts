import type { TSelectOption } from "@/types";

export const toSelectOptions = <T>(
  items: T[] = [],
  labelGetter = (item: T) => (item as { name: string }).name,
  idGetter = (item: T) => (item as Pick<TSelectOption, "id">).id,
): TSelectOption[] =>
  items.map((item) => ({ id: idGetter(item), value: labelGetter(item) }));
