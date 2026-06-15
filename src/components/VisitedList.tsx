"use client";

import { X } from "lucide-react";
import { getVisitedCountries } from "@/lib/countryUtils";

type VisitedListProps = {
  visitedCountryCodes: string[];
  onRemoveCountry: (countryCode: string) => void;
};

export function VisitedList({
  visitedCountryCodes,
  onRemoveCountry,
}: VisitedListProps) {
  const visitedCountries = getVisitedCountries(visitedCountryCodes);

  return (
    <section className="rounded-xl border border-line bg-white/65 p-3">
      <div className="mb-2 flex items-center justify-between">
        <h2 className="text-sm font-semibold">已去过</h2>
        <span className="text-xs text-muted">{visitedCountries.length} 个</span>
      </div>

      {visitedCountries.length === 0 ? (
        <p className="rounded-lg bg-paper px-3 py-4 text-center text-sm text-muted">
          还没有选择国家或地区
        </p>
      ) : (
        <div className="flex max-h-44 flex-wrap gap-2 overflow-auto pr-1 thin-scrollbar">
          {visitedCountries.map((country) => (
            <button
              key={country.code}
              type="button"
              onClick={() => onRemoveCountry(country.code)}
              className="inline-flex items-center gap-1 rounded-full border border-line bg-white px-2.5 py-1.5 text-xs text-ink transition hover:border-accent hover:text-accent"
              title="点击移除"
            >
              {country.nameZh}
              <X className="h-3.5 w-3.5" />
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
