import rawCountries from "world-countries";
import type { Continent, Country } from "@/types";

type WorldCountry = {
  cca2: string;
  cca3?: string;
  ccn3?: string;
  name: {
    common: string;
  };
  region?: string;
  subregion?: string;
  latlng?: [number, number];
  translations?: {
    zho?: {
      common?: string;
    };
  };
};

const countryNameZhOverrides: Record<string, string> = {
  CN: "中国大陆",
  HK: "香港",
  MO: "澳门",
  TW: "台湾",
  GL: "格陵兰",
  FO: "法罗群岛",
  PR: "波多黎各",
  GU: "关岛",
  VI: "美属维尔京群岛",
  VG: "英属维尔京群岛",
  KY: "开曼群岛",
  BM: "百慕大",
  AW: "阿鲁巴",
  CW: "库拉索",
  SX: "荷属圣马丁",
  MF: "法属圣马丁",
  BL: "圣巴泰勒米",
  RE: "留尼汪",
  YT: "马约特",
  PF: "法属波利尼西亚",
  NC: "新喀里多尼亚",
  MP: "北马里亚纳群岛",
  AS: "美属萨摩亚",
  AX: "奥兰群岛",
  GG: "根西",
  JE: "泽西",
  IM: "马恩岛",
};

const continentRank: Record<Continent, number> = {
  亚洲: 0,
  欧洲: 1,
  非洲: 2,
  北美洲: 3,
  南美洲: 4,
  大洋洲: 5,
  南极洲: 6,
  其他地区: 7,
};

function toContinent(country: WorldCountry): Continent {
  if (country.region === "Asia") return "亚洲";
  if (country.region === "Europe") return "欧洲";
  if (country.region === "Africa") return "非洲";
  if (country.region === "Oceania") return "大洋洲";
  if (country.region === "Antarctic") return "南极洲";

  if (country.region === "Americas") {
    return country.subregion === "South America" ? "南美洲" : "北美洲";
  }

  return "其他地区";
}

function normalizeNumericCode(code?: string): string {
  return String(code ?? "").padStart(3, "0");
}

const generatedCountries: Country[] = (rawCountries as WorldCountry[])
  .filter((country) => country.cca2 && country.ccn3)
  .map((country) => ({
    code: country.cca2,
    numericCode: normalizeNumericCode(country.ccn3),
    alpha3Code: country.cca3,
    nameZh:
      countryNameZhOverrides[country.cca2] ??
      country.translations?.zho?.common ??
      country.name.common,
    nameEn: country.name.common,
    continent: toContinent(country),
    latitude: country.latlng?.[0],
    longitude: country.latlng?.[1],
  }));

const customCountries: Country[] = [
  {
    code: "XSOM",
    nameZh: "索马里兰",
    nameEn: "Somaliland",
    continent: "非洲",
    latitude: 9.55,
    longitude: 44.05,
  },
];

export const countries: Country[] = [...generatedCountries, ...customCountries]
  .sort((a, b) => {
    const rankDelta = continentRank[a.continent] - continentRank[b.continent];
    if (rankDelta !== 0) return rankDelta;
    return a.nameZh.localeCompare(b.nameZh, "zh-CN");
  });

export const allCountryCodes = countries.map((country) => country.code);
