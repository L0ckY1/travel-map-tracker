"use client";

import { useCallback, useMemo } from "react";
import { countries } from "@/data/countries";
import { countryByCode, normalizeCountryCode } from "@/lib/countryUtils";
import type { TravelState } from "@/types";
import { useLocalStorage } from "./useLocalStorage";

const STORAGE_KEY = "travel-map-state";

const initialTravelState: TravelState = {
  visitedCountryCodes: [],
  updatedAt: undefined,
};

export function useTravelState() {
  const [state, setState, hydrated] = useLocalStorage<TravelState>(
    STORAGE_KEY,
    initialTravelState,
  );

  const visitedCountryCodes = useMemo(() => {
    const rawCodes = Array.isArray(state.visitedCountryCodes)
      ? state.visitedCountryCodes
      : [];

    return Array.from(
      new Set(
        rawCodes
          .map(normalizeCountryCode)
          .filter((code) => countryByCode.has(code)),
      ),
    );
  }, [state.visitedCountryCodes]);

  const visitedCodeSet = useMemo(
    () => new Set(visitedCountryCodes),
    [visitedCountryCodes],
  );

  const toggleCountry = useCallback(
    (countryCode: string) => {
      const normalizedCode = normalizeCountryCode(countryCode);
      if (!countryByCode.has(normalizedCode)) return;

      setState((currentState) => {
        const currentCodes = new Set(
          currentState.visitedCountryCodes
            .map(normalizeCountryCode)
            .filter((code) => countryByCode.has(code)),
        );

        if (currentCodes.has(normalizedCode)) {
          currentCodes.delete(normalizedCode);
        } else {
          currentCodes.add(normalizedCode);
        }

        return {
          visitedCountryCodes: Array.from(currentCodes),
          updatedAt: new Date().toISOString(),
        };
      });
    },
    [setState],
  );

  const removeCountry = useCallback(
    (countryCode: string) => {
      const normalizedCode = normalizeCountryCode(countryCode);
      setState((currentState) => ({
        visitedCountryCodes: currentState.visitedCountryCodes.filter(
          (code) => normalizeCountryCode(code) !== normalizedCode,
        ),
        updatedAt: new Date().toISOString(),
      }));
    },
    [setState],
  );

  const replaceState = useCallback(
    (nextState: TravelState) => {
      setState({
        visitedCountryCodes: Array.from(new Set(nextState.visitedCountryCodes)),
        updatedAt: nextState.updatedAt ?? new Date().toISOString(),
      });
    },
    [setState],
  );

  const clearState = useCallback(() => {
    setState({
      visitedCountryCodes: [],
      updatedAt: new Date().toISOString(),
    });
  }, [setState]);

  const completionRate = useMemo(() => {
    return ((visitedCountryCodes.length / countries.length) * 100).toFixed(1);
  }, [visitedCountryCodes.length]);

  return {
    hydrated,
    visitedCountryCodes,
    visitedCodeSet,
    completionRate,
    toggleCountry,
    removeCountry,
    replaceState,
    clearState,
  };
}
