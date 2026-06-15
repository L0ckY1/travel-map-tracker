"use client";

import { useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Graticule,
  ZoomableGroup,
} from "react-simple-maps";
import { WORLD_ATLAS_URL } from "@/data/mapData";
import {
  countryByCode,
  getFeatureCode,
  getMapFeatureLabel,
} from "@/lib/countryUtils";
import { Tooltip } from "./Tooltip";

type FlatWorldMapProps = {
  visitedCodeSet: Set<string>;
  onToggleCountry: (countryCode: string) => void;
};

export function FlatWorldMap({
  visitedCodeSet,
  onToggleCountry,
}: FlatWorldMapProps) {
  const [tooltip, setTooltip] = useState<{
    label: string;
    x: number;
    y: number;
  } | null>(null);

  return (
    <div className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-line bg-[#f8f7f3] lg:min-h-0">
      <ComposableMap
        projectionConfig={{ scale: 145 }}
        className="h-full w-full"
        role="img"
        aria-label="平面世界地图"
      >
        <ZoomableGroup center={[8, 8]} zoom={1}>
          <Graticule className="map-graticule" />
          <Geographies geography={WORLD_ATLAS_URL}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const featureCode = getFeatureCode(geo);
                const country = featureCode
                  ? countryByCode.get(featureCode)
                  : undefined;
                const isVisited = Boolean(
                  featureCode && visitedCodeSet.has(featureCode),
                );

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() => {
                      if (featureCode && country) {
                        onToggleCountry(featureCode);
                        return;
                      }

                      if (process.env.NODE_ENV !== "production") {
                        console.warn("No country mapping for map feature", {
                          id: geo.id,
                          properties: geo.properties,
                        });
                      }
                    }}
                    onMouseEnter={(event) => {
                      setTooltip({
                        label: getMapFeatureLabel(geo),
                        x: event.clientX,
                        y: event.clientY,
                      });
                    }}
                    onMouseMove={(event) => {
                      setTooltip((currentTooltip) =>
                        currentTooltip
                          ? {
                              ...currentTooltip,
                              x: event.clientX,
                              y: event.clientY,
                            }
                          : null,
                      );
                    }}
                    onMouseLeave={() => setTooltip(null)}
                    style={{
                      default: {
                        fill: isVisited ? "#b5794b" : "#ddd8cf",
                        stroke: "#f7f6f2",
                        strokeWidth: 0.55,
                        outline: "none",
                        cursor: featureCode && country ? "pointer" : "default",
                      },
                      hover: {
                        fill: isVisited ? "#965f38" : "#c8c1b7",
                        stroke: "#f7f6f2",
                        strokeWidth: 0.55,
                        outline: "none",
                        cursor: featureCode && country ? "pointer" : "default",
                      },
                      pressed: {
                        fill: "#8a5432",
                        stroke: "#f7f6f2",
                        strokeWidth: 0.55,
                        outline: "none",
                      },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
      {tooltip ? <Tooltip {...tooltip} /> : null}
    </div>
  );
}
