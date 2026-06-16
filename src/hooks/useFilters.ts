import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { FilterState } from "../types";
import { PRICE_BOUNDS } from "../data/mockServices";

const DEFAULTS: FilterState = {
  route: "",
  minPrice: PRICE_BOUNDS.min,
  maxPrice: PRICE_BOUNDS.max,
  containerType: "",
};

export function useFilters() {
  const [searchParams, setSearchParams] = useSearchParams();

  const filters: FilterState = useMemo(() => {
    return {
      route: searchParams.get("route") ?? DEFAULTS.route,
      minPrice: Number(searchParams.get("minPrice") ?? DEFAULTS.minPrice),
      maxPrice: Number(searchParams.get("maxPrice") ?? DEFAULTS.maxPrice),
      containerType: searchParams.get("containerType") ?? DEFAULTS.containerType,
    };
  }, [searchParams]);

  const setFilter = useCallback(
    <K extends keyof FilterState>(key: K, value: FilterState[K]) => {
      setSearchParams(
        (prev) => {
          const next = new URLSearchParams(prev);
          const defaultVal = DEFAULTS[key];
          if (value === defaultVal || value === "" || value === null) {
            next.delete(key);
          } else {
            next.set(key, String(value));
          }
          return next;
        },
        { replace: true }
      );
    },
    [setSearchParams]
  );

  const resetFilters = useCallback(() => {
    setSearchParams({}, { replace: true });
  }, [setSearchParams]);

  const isFiltered =
    filters.route !== DEFAULTS.route ||
    filters.containerType !== DEFAULTS.containerType ||
    filters.minPrice !== DEFAULTS.minPrice ||
    filters.maxPrice !== DEFAULTS.maxPrice;

  return { filters, setFilter, resetFilters, isFiltered, defaults: DEFAULTS };
}
