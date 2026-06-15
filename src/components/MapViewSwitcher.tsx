"use client";

import { Globe2, Map } from "lucide-react";
import type { MapView } from "@/types";

type MapViewSwitcherProps = {
  value: MapView;
  onChange: (value: MapView) => void;
};

export function MapViewSwitcher({ value, onChange }: MapViewSwitcherProps) {
  const items: Array<{ value: MapView; label: string; icon: React.ReactNode }> = [
    { value: "flat", label: "平面地图", icon: <Map className="h-4 w-4" /> },
    { value: "globe", label: "3D 地球", icon: <Globe2 className="h-4 w-4" /> },
  ];

  return (
    <div className="inline-flex rounded-full border border-line bg-white/75 p-1 shadow-sm">
      {items.map((item) => {
        const active = value === item.value;

        return (
          <button
            key={item.value}
            type="button"
            onClick={() => onChange(item.value)}
            className={`inline-flex items-center gap-2 rounded-full px-3 py-2 text-sm transition ${
              active
                ? "bg-ink text-white shadow-sm"
                : "text-muted hover:bg-paper hover:text-ink"
            }`}
          >
            {item.icon}
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
