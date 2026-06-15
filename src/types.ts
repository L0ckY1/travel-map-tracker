export type Continent =
  | "亚洲"
  | "欧洲"
  | "非洲"
  | "北美洲"
  | "南美洲"
  | "大洋洲"
  | "南极洲"
  | "其他地区";

export type Country = {
  code: string;
  numericCode?: string;
  alpha3Code?: string;
  nameZh: string;
  nameEn: string;
  continent: Continent;
  latitude?: number;
  longitude?: number;
};

export type TravelState = {
  visitedCountryCodes: string[];
  updatedAt?: string;
};

export type MapView = "flat" | "globe";
