"use client";

import { useState } from "react";
import { CountrySidebar } from "@/components/CountrySidebar";
import { FlatWorldMap } from "@/components/FlatWorldMap";
import { GlobeMap } from "@/components/GlobeMap";
import { MapViewSwitcher } from "@/components/MapViewSwitcher";
import { useTravelState } from "@/hooks/useTravelState";
import type { MapView } from "@/types";

export function TravelMapApp() {
  const [mapView, setMapView] = useState<MapView>("flat");
  const {
    hydrated,
    visitedCountryCodes,
    visitedCodeSet,
    completionRate,
    toggleCountry,
    removeCountry,
    replaceState,
    clearState,
  } = useTravelState();

  return (
    <main className="h-screen overflow-hidden p-3 sm:p-4 lg:p-5">
      <div className="mx-auto flex h-full w-full max-w-[1600px] flex-col gap-3 overflow-hidden lg:grid lg:grid-cols-[380px_minmax(0,1fr)]">
        <section className="order-2 min-h-0 flex-1 overflow-hidden lg:order-1 lg:h-full">
          <CountrySidebar
            visitedCountryCodes={visitedCountryCodes}
            visitedCodeSet={visitedCodeSet}
            completionRate={completionRate}
            onToggleCountry={toggleCountry}
            onRemoveCountry={removeCountry}
            onImport={replaceState}
            onClear={clearState}
          />
        </section>

        <section className="order-1 flex h-[52vh] min-h-0 flex-col gap-3 overflow-hidden lg:order-2 lg:h-full">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-line bg-white/45 p-3 shadow-soft backdrop-blur">
            <div>
              <p className="text-xs text-muted">
                {mapView === "flat" ? "平面世界地图" : "三维地球地图"}
              </p>
              <p className="text-sm font-medium">
                {mapView === "flat"
                  ? "点击国家/地区即可切换已去过状态，已选择区域会自动高亮。"
                  : "拖拽旋转地球，滚轮缩放，已去过区域会以多边形高亮显示。"}
              </p>
            </div>
            <MapViewSwitcher value={mapView} onChange={setMapView} />
          </div>

          {!hydrated ? (
            <div className="flex min-h-0 flex-1 items-center justify-center rounded-2xl border border-line bg-white/60 text-sm text-muted">
              正在读取本地记录...
            </div>
          ) : (
            <div className="min-h-0 flex-1">
              {mapView === "flat" ? (
                <FlatWorldMap
                  visitedCodeSet={visitedCodeSet}
                  onToggleCountry={toggleCountry}
                />
              ) : (
                <GlobeMap
                  visitedCodeSet={visitedCodeSet}
                  onToggleCountry={toggleCountry}
                />
              )}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
