"use client";

import {
  geoGraticule10,
  geoOrthographic,
  geoPath,
  type GeoProjection,
} from "d3-geo";
import { useEffect, useMemo, useRef, useState } from "react";
import { feature } from "topojson-client";
import { WORLD_ATLAS_URL } from "@/data/mapData";
import {
  countryByCode,
  getFeatureCode,
  getMapFeatureLabel,
} from "@/lib/countryUtils";
import { Tooltip } from "./Tooltip";

type GeoFeature = {
  id?: string | number;
  type: "Feature";
  properties?: Record<string, unknown>;
  geometry: unknown;
};

type GeoFeatureCollection = {
  type: "FeatureCollection";
  features: GeoFeature[];
};

type GlobeMapProps = {
  visitedCodeSet: Set<string>;
  onToggleCountry: (countryCode: string) => void;
};

type DragState = {
  x: number;
  y: number;
  rotation: [number, number];
};

const sphere = { type: "Sphere" } as const;
const graticule = geoGraticule10();

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function GlobeMap({ visitedCodeSet, onToggleCountry }: GlobeMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [features, setFeatures] = useState<GeoFeature[]>([]);
  const [size, setSize] = useState({ width: 760, height: 520 });
  const [rotation, setRotation] = useState<[number, number]>([-105, -28]);
  const [zoom, setZoom] = useState(1);
  const [dragState, setDragState] = useState<DragState | null>(null);
  const [tooltip, setTooltip] = useState<{
    label: string;
    x: number;
    y: number;
  } | null>(null);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const observer = new ResizeObserver(([entry]) => {
      if (!entry) return;
      setSize({
        width: Math.max(320, entry.contentRect.width),
        height: Math.max(280, entry.contentRect.height),
      });
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadWorldData() {
      try {
        const response = await fetch(WORLD_ATLAS_URL);
        if (!response.ok) throw new Error("地图数据加载失败");

        const topology = (await response.json()) as {
          objects: { countries: unknown };
        };
        const collection = feature(
          topology,
          topology.objects.countries,
        ) as GeoFeatureCollection;

        if (process.env.NODE_ENV !== "production") {
          const somalilandFeatures = collection.features
            .filter((featureItem) =>
              getMapFeatureLabel(featureItem).toLowerCase().includes("somaliland"),
            )
            .map((featureItem) => ({
              id: featureItem.id,
              properties: {
                name: featureItem.properties?.name,
                ADMIN: featureItem.properties?.ADMIN,
                NAME: featureItem.properties?.NAME,
                ISO_A2: featureItem.properties?.ISO_A2,
                ISO_A3: featureItem.properties?.ISO_A3,
                ADM0_A3: featureItem.properties?.ADM0_A3,
                SOVEREIGNT: featureItem.properties?.SOVEREIGNT,
                TYPE: featureItem.properties?.TYPE,
              },
            }));

          if (somalilandFeatures.length > 0) {
            console.info("Somaliland map feature data", somalilandFeatures);
          }
        }

        if (!cancelled) setFeatures(collection.features);
      } catch {
        if (!cancelled) setLoadError("无法加载地球地图数据，请检查网络连接。");
      }
    }

    void loadWorldData();

    return () => {
      cancelled = true;
    };
  }, []);

  const projection = useMemo<GeoProjection>(() => {
    const radius = Math.min(size.width, size.height) * 0.43 * zoom;
    return geoOrthographic()
      .translate([size.width / 2, size.height / 2])
      .scale(radius)
      .rotate(rotation)
      .clipAngle(90);
  }, [rotation, size.height, size.width, zoom]);

  const path = useMemo(() => geoPath(projection), [projection]);

  const countryPaths = useMemo(() => {
    return features
      .map((featureItem, index) => {
        const featureCode = getFeatureCode(featureItem);
        const country = featureCode
          ? countryByCode.get(featureCode)
          : undefined;
        const d = path(featureItem as Parameters<typeof path>[0]);

        if (!d) return null;

        return {
          d,
          featureCode,
          key: `${featureCode ?? "unmapped"}-${String(featureItem.id ?? index)}-${index}`,
          country,
          isVisited: Boolean(featureCode && visitedCodeSet.has(featureCode)),
          label: getMapFeatureLabel(featureItem),
          rawFeature: featureItem,
        };
      })
      .filter((item): item is NonNullable<typeof item> => Boolean(item));
  }, [features, path, visitedCodeSet]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragState) return;

    const dx = event.clientX - dragState.x;
    const dy = event.clientY - dragState.y;

    setRotation([
      dragState.rotation[0] + dx / 3,
      clamp(dragState.rotation[1] - dy / 3, -80, 80),
    ]);
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full min-h-[280px] overflow-hidden rounded-2xl border border-line bg-[#f8f7f3] lg:min-h-0"
      onPointerMove={handlePointerMove}
      onPointerUp={() => setDragState(null)}
      onPointerLeave={() => {
        setDragState(null);
        setTooltip(null);
      }}
      onWheel={(event) => {
        event.preventDefault();
        const nextZoom = zoom + (event.deltaY > 0 ? -0.08 : 0.08);
        setZoom(clamp(nextZoom, 0.78, 1.65));
      }}
    >
      {loadError ? (
        <div className="flex h-full items-center justify-center p-6 text-center text-sm text-muted">
          {loadError}
        </div>
      ) : (
        <svg
          width={size.width}
          height={size.height}
          viewBox={`0 0 ${size.width} ${size.height}`}
          className="h-full w-full cursor-grab touch-none active:cursor-grabbing"
          style={{ backgroundColor: "#f8f7f3" }}
          role="img"
          aria-label="三维地球地图"
          onPointerDown={(event) => {
            event.currentTarget.setPointerCapture(event.pointerId);
            setDragState({
              x: event.clientX,
              y: event.clientY,
              rotation,
            });
          }}
        >
          <rect width={size.width} height={size.height} fill="#f8f7f3" />
          <defs>
            <radialGradient id="globeWater" cx="38%" cy="28%" r="70%">
              <stop offset="0%" stopColor="#fbfaf7" />
              <stop offset="72%" stopColor="#ebe4da" />
              <stop offset="100%" stopColor="#d8cec2" />
            </radialGradient>
          </defs>
          <path d={path(sphere) ?? ""} fill="url(#globeWater)" />
          <path
            d={path(graticule) ?? ""}
            fill="none"
            stroke="#d6cec4"
            strokeWidth={0.55}
            opacity={0.72}
          />
          {countryPaths.map((item) => (
            <path
              key={item.key}
              d={item.d}
              fill={item.isVisited ? "#b5794b" : "#d9d4cc"}
              stroke="#f8f7f3"
              strokeWidth={item.isVisited ? 0.75 : 0.45}
              opacity={item.isVisited ? 1 : 0.88}
              shapeRendering="geometricPrecision"
              onClick={(event) => {
                event.stopPropagation();
                if (item.featureCode && item.country) {
                  onToggleCountry(item.featureCode);
                  return;
                }

                if (process.env.NODE_ENV !== "production") {
                  console.warn("No country mapping for globe feature", {
                    id: item.rawFeature.id,
                    properties: item.rawFeature.properties,
                  });
                }
              }}
              onPointerEnter={(event) => {
                setTooltip({
                  label: item.label,
                  x: event.clientX,
                  y: event.clientY,
                });
              }}
              onPointerMove={(event) => {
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
              onPointerLeave={() => setTooltip(null)}
            />
          ))}
          <path
            d={path(sphere) ?? ""}
            fill="none"
            stroke="#cfc5ba"
            strokeWidth={1}
          />
        </svg>
      )}

      <div className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-line bg-white/80 px-3 py-1.5 text-xs text-muted shadow-sm">
        拖拽旋转 · 滚轮缩放
      </div>
      {tooltip ? <Tooltip {...tooltip} /> : null}
    </div>
  );
}
