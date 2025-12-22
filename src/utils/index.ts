import { VIE_CHAR_MAP } from "@/constants/commons";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { onlyNumberAndDot } from "./regex";
import { ACCEPTED_CURRENCY } from "@/types/profile";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => {
      fn(...args);
    }, delay);
  };
}

export function convertVIEtaENG(value: string) {
  if (!value) return "";

  let chartMaps = VIE_CHAR_MAP;
  const upperCharMap: Record<string, string> = {};
  for (const key in VIE_CHAR_MAP) {
    upperCharMap[key.toUpperCase()] =
      VIE_CHAR_MAP[key as keyof typeof chartMaps].toUpperCase();
  }
  chartMaps = {
    ...chartMaps,
    ...upperCharMap,
  };
  return value
    ?.toString()
    ?.replace(/[\u0300-\u036f]/g, "")
    .split("")
    .map((char) => chartMaps[char as keyof typeof chartMaps] || char)
    .join("");
}

export const generateUUID = () => {
  const timestamp = Date.now().toString(36);
  const randomValues = Array.from({ length: 5 }, () =>
    Math.floor(Math.random() * 36).toString(36),
  ).join("");
  const uniquePart = Math.random().toString(36).substring(2, 8);
  return `id-${timestamp}-${randomValues}-${uniquePart}`;
};

export const isNumberAndDot = (value: string): boolean => {
  if (!value) return false;
  return onlyNumberAndDot.test(value);
};
export const isProduction = process.env.NEXT_PUBLIC_DEV === "production";

export const generateCurrencyDisplayName = (currency: string) => {
  if (!currency) return "";

  switch (currency) {
    case ACCEPTED_CURRENCY.USDV:
      return "USDv";

    default:
      return currency.toUpperCase();
  }
};
