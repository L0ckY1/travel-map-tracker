"use client";

import { Search } from "lucide-react";

type CountrySearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export function CountrySearch({ value, onChange }: CountrySearchProps) {
  return (
    <label className="relative block">
      <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="搜索国家/地区、英文名或 code"
        className="w-full rounded-xl border border-line bg-white/85 py-2.5 pl-9 pr-3 text-sm text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accentSoft/60"
      />
    </label>
  );
}
