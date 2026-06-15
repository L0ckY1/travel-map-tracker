"use client";

import { useMemo, useState } from "react";
import { countries } from "@/data/countries";
import {
  filterCountries,
  groupCountriesByContinent,
} from "@/lib/countryUtils";
import type { TravelState } from "@/types";
import { ContinentSection } from "./ContinentSection";
import { CountrySearch } from "./CountrySearch";
import { ImportExportPanel } from "./ImportExportPanel";
import { StatsPanel } from "./StatsPanel";
import { VisitedList } from "./VisitedList";

type CountrySidebarProps = {
  visitedCountryCodes: string[];
  visitedCodeSet: Set<string>;
  completionRate: string;
  onToggleCountry: (countryCode: string) => void;
  onRemoveCountry: (countryCode: string) => void;
  onImport: (state: TravelState) => void;
  onClear: () => void;
};

export function CountrySidebar({
  visitedCountryCodes,
  visitedCodeSet,
  completionRate,
  onToggleCountry,
  onRemoveCountry,
  onImport,
  onClear,
}: CountrySidebarProps) {
  const [query, setQuery] = useState("");

  const filteredCountries = useMemo(
    () => filterCountries(query, countries),
    [query],
  );

  const groups = useMemo(
    () => groupCountriesByContinent(filteredCountries),
    [filteredCountries],
  );

  return (
    <aside className="flex h-full min-h-0 flex-col gap-3 overflow-y-auto rounded-2xl border border-line bg-white/45 p-4 shadow-soft backdrop-blur thin-scrollbar lg:overflow-hidden">
      <div className="shrink-0">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-accent">
          Travel Map Tracker
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">
          我的旅行地图
        </h1>
        <p className="mt-1 text-sm leading-6 text-muted">
          搜索、勾选或点击地图，记录你去过的国家和地区。
        </p>
      </div>

      <StatsPanel
        visitedCountryCodes={visitedCountryCodes}
        completionRate={completionRate}
      />

      <div className="shrink-0">
        <CountrySearch value={query} onChange={setQuery} />
      </div>

      <div className="min-h-[180px] max-h-[32vh] flex-none space-y-2 overflow-y-auto pr-1 thin-scrollbar lg:min-h-0 lg:max-h-none lg:flex-1">
        {groups.map((group) => (
          <ContinentSection
            key={group.continent}
            continent={group.continent}
            countries={group.countries}
            visitedCodeSet={visitedCodeSet}
            onToggleCountry={onToggleCountry}
            defaultOpen={Boolean(query) || group.continent === "亚洲"}
          />
        ))}
      </div>

      <div className="shrink-0">
        <VisitedList
          visitedCountryCodes={visitedCountryCodes}
          onRemoveCountry={onRemoveCountry}
        />
      </div>

      <div className="shrink-0">
        <ImportExportPanel
          visitedCountryCodes={visitedCountryCodes}
          onImport={onImport}
          onClear={onClear}
        />
      </div>
    </aside>
  );
}
