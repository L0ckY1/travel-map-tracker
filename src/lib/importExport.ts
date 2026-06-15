import { countryByCode, normalizeCountryCode } from "@/lib/countryUtils";
import type { TravelState } from "@/types";

export function createExportPayload(visitedCountryCodes: string[]): TravelState {
  return {
    visitedCountryCodes,
    updatedAt: new Date().toISOString(),
  };
}

export function stringifyTravelState(visitedCountryCodes: string[]) {
  return JSON.stringify(createExportPayload(visitedCountryCodes), null, 2);
}

export function parseTravelStateJson(input: string): TravelState {
  let parsed: unknown;

  try {
    parsed = JSON.parse(input);
  } catch {
    throw new Error("导入失败：不是合法 JSON。");
  }

  if (
    !parsed ||
    typeof parsed !== "object" ||
    !Array.isArray((parsed as TravelState).visitedCountryCodes)
  ) {
    throw new Error("导入失败：缺少 visitedCountryCodes 数组。");
  }

  const uniqueCodes = Array.from(
    new Set(
      (parsed as TravelState).visitedCountryCodes
        .filter((code): code is string => typeof code === "string")
        .map(normalizeCountryCode),
    ),
  );

  const invalidCodes = uniqueCodes.filter((code) => !countryByCode.has(code));

  if (invalidCodes.length > 0) {
    throw new Error(`导入失败：存在未知 code：${invalidCodes.join(", ")}。`);
  }

  return {
    visitedCountryCodes: uniqueCodes,
    updatedAt:
      typeof (parsed as TravelState).updatedAt === "string"
        ? (parsed as TravelState).updatedAt
        : new Date().toISOString(),
  };
}
