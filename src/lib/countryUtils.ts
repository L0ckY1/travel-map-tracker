import { countries } from "@/data/countries";
import type { Continent, Country } from "@/types";

export const continents: Continent[] = [
  "亚洲",
  "欧洲",
  "非洲",
  "北美洲",
  "南美洲",
  "大洋洲",
  "南极洲",
  "其他地区",
];

export const countryByCode = new Map(
  countries.map((country) => [country.code, country]),
);

export const countryByNumericCode = new Map(
  countries
    .filter((country): country is Country & { numericCode: string } =>
      Boolean(country.numericCode),
    )
    .map((country) => [country.numericCode, country]),
);

export const countryByAlpha3Code = new Map(
  countries
    .filter((country): country is Country & { alpha3Code: string } =>
      Boolean(country.alpha3Code),
    )
    .map((country) => [country.alpha3Code.toUpperCase(), country]),
);

const countryByEnglishName = new Map(
  countries.map((country) => [country.nameEn.toLowerCase(), country]),
);

export function normalizeCountryCode(code: string) {
  return code.trim().toUpperCase();
}

export function normalizeNumericId(value: unknown) {
  return String(value ?? "").padStart(3, "0");
}

export type MapFeatureLike = {
  id?: unknown;
  properties?: Record<string, unknown>;
};

const customFeatureCodeByName: Record<string, string> = {
  somaliland: "XSOM",
};

function readStringProperty(
  properties: Record<string, unknown> | undefined,
  keys: string[],
) {
  if (!properties) return "";

  for (const key of keys) {
    const value = properties[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    if (typeof value === "number") return String(value);
  }

  return "";
}

export function getMapFeatureName(feature: MapFeatureLike) {
  return readStringProperty(feature.properties, [
    "name",
    "NAME",
    "ADMIN",
    "SOVEREIGNT",
    "NAME_EN",
  ]);
}

export function getFeatureCode(feature: MapFeatureLike) {
  const properties = feature.properties;
  const featureName = getMapFeatureName(feature);
  const normalizedName = featureName.toLowerCase();

  if (customFeatureCodeByName[normalizedName]) {
    return customFeatureCodeByName[normalizedName];
  }

  const alpha2 = readStringProperty(properties, ["ISO_A2", "iso_a2", "SU_A2"]);
  const normalizedAlpha2 = normalizeCountryCode(alpha2);
  if (countryByCode.has(normalizedAlpha2)) return normalizedAlpha2;

  const alpha3 = readStringProperty(properties, [
    "ISO_A3",
    "iso_a3",
    "ADM0_A3",
    "adm0_a3",
    "GU_A3",
    "SOV_A3",
  ]);
  const alpha3Country = countryByAlpha3Code.get(normalizeCountryCode(alpha3));
  if (alpha3Country) return alpha3Country.code;

  const numericId = normalizeNumericId(
    feature.id ?? readStringProperty(properties, ["id", "ID", "ISO_N3"]),
  );
  const numericCountry = countryByNumericCode.get(numericId);
  if (numericCountry) return numericCountry.code;

  const nameCountry = countryByEnglishName.get(normalizedName);
  return nameCountry?.code ?? null;
}

export function getMapFeatureLabel(feature: MapFeatureLike) {
  const featureCode = getFeatureCode(feature);
  const country = featureCode ? countryByCode.get(featureCode) : undefined;

  if (country) {
    return `${country.nameZh} · ${country.nameEn} · ${country.code}`;
  }

  return getMapFeatureName(feature) || "未知地区";
}

export function filterCountries(query: string, source: Country[] = countries) {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return source;

  return source.filter((country) => {
    return (
      country.code.toLowerCase().includes(normalizedQuery) ||
      country.nameZh.toLowerCase().includes(normalizedQuery) ||
      country.nameEn.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function groupCountriesByContinent(source: Country[]) {
  return continents.map((continent) => ({
    continent,
    countries: source.filter((country) => country.continent === continent),
  }));
}

export function getVisitedCountries(codes: string[]) {
  return codes
    .map((code) => countryByCode.get(code))
    .filter((country): country is Country => Boolean(country))
    .sort((a, b) => a.nameZh.localeCompare(b.nameZh, "zh-CN"));
}

export function getVisitedContinents(codes: string[]) {
  const visited = new Set(
    getVisitedCountries(codes).map((country) => country.continent),
  );
  return continents.filter((continent) => visited.has(continent));
}
