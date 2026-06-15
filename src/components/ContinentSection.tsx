"use client";

import { ChevronDown } from "lucide-react";
import type { Continent, Country } from "@/types";

type ContinentSectionProps = {
  continent: Continent;
  countries: Country[];
  visitedCodeSet: Set<string>;
  onToggleCountry: (countryCode: string) => void;
  defaultOpen?: boolean;
};

export function ContinentSection({
  continent,
  countries,
  visitedCodeSet,
  onToggleCountry,
  defaultOpen = false,
}: ContinentSectionProps) {
  const visitedCount = countries.filter((country) =>
    visitedCodeSet.has(country.code),
  ).length;

  if (countries.length === 0) return null;

  return (
    <details
      className="group rounded-xl border border-line bg-white/65"
      open={defaultOpen}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-2 px-3 py-2.5">
        <span className="text-sm font-medium">{continent}</span>
        <span className="flex items-center gap-2 text-xs text-muted">
          {visitedCount} / {countries.length}
          <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
        </span>
      </summary>
      <div className="border-t border-line">
        {countries.map((country) => {
          const checked = visitedCodeSet.has(country.code);

          return (
            <button
              key={country.code}
              type="button"
              onClick={() => onToggleCountry(country.code)}
              className={`flex w-full items-center gap-3 px-3 py-2 text-left text-sm transition hover:bg-paper ${
                checked ? "bg-accentSoft/45" : ""
              }`}
            >
              <span
                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                  checked
                    ? "border-accent bg-accent"
                    : "border-line bg-white"
                }`}
              >
                {checked ? (
                  <span className="h-1.5 w-1.5 rounded-full bg-white" />
                ) : null}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium">{country.nameZh}</span>
                <span className="block truncate text-xs text-muted">
                  {country.nameEn} · {country.code}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </details>
  );
}
