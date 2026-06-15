"use client";

import { countries } from "@/data/countries";
import { getVisitedContinents } from "@/lib/countryUtils";

type StatsPanelProps = {
  visitedCountryCodes: string[];
  completionRate: string;
};

export function StatsPanel({
  visitedCountryCodes,
  completionRate,
}: StatsPanelProps) {
  const visitedContinents = getVisitedContinents(visitedCountryCodes);

  return (
    <section className="grid grid-cols-2 gap-2">
      <div className="rounded-xl border border-line bg-white/75 p-3">
        <p className="text-xs text-muted">已去过</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight">
          {visitedCountryCodes.length}
          <span className="text-sm font-medium text-muted"> / {countries.length}</span>
        </p>
      </div>
      <div className="rounded-xl border border-line bg-white/75 p-3">
        <p className="text-xs text-muted">完成度</p>
        <p className="mt-1 text-2xl font-semibold tracking-tight">
          {completionRate}
          <span className="text-sm font-medium text-muted">%</span>
        </p>
      </div>
      <div className="col-span-2 rounded-xl border border-line bg-white/75 p-3">
        <p className="text-xs text-muted">去过的洲</p>
        <p className="mt-1 text-sm leading-6">
          {visitedContinents.length > 0 ? visitedContinents.join("、") : "暂无"}
        </p>
      </div>
    </section>
  );
}
