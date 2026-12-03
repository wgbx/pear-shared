'use client';

import { parseAsStringEnum, useQueryState } from 'nuqs';

export function useQueryParamState<T extends string>(
  key: string,
  values: Record<string, T>,
  defaultValue: NoInfer<T>,
) {
  return useQueryState(
    key,
    parseAsStringEnum(Object.values(values)).withDefault(defaultValue),
  );
}
