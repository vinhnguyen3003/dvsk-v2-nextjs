import { customDecimalRegex } from "./regex";

export const formatTrxId = (trxId: string, length: number = 7) => {
  if (!trxId) return "";

  return `${trxId?.slice(0, length)}...${trxId?.slice(
    trxId.length - length,
    trxId.length,
  )}`;
};

export const formatEmail = (email: string, visibleLength: number = 3) => {
  if (!email) return "";

  const [localPart, domain] = email.split("@");

  if (!localPart || !domain) return email;

  if (localPart.length <= visibleLength) {
    return `${localPart}@${domain}`;
  }

  return `${localPart.slice(0, visibleLength)}...@${domain}`;
};

export const formatDecimalNumber = (
  value: string | number,
  decimal: number = 2,
) => {
  if (!value) return 0;
  return Number.parseFloat(Number(value).toFixed(decimal));
};

export const numberWithComma = (value: number): string => {
  if (!value && value !== 0) return "0";
  const parseCommaRegex = /\B(?=(\d{3})+(?!\d))/g;
  const [integer, decimal] = value.toString().split(".");
  return decimal
    ? integer.replace(parseCommaRegex, ",") + "." + decimal
    : integer.replace(parseCommaRegex, ",");
};

export const formatCustomDecimalNoRounded = (
  value: number | string,
  decimalNumber: number,
) => {
  return (
    value.toString().match(customDecimalRegex(decimalNumber))?.[0] || value
  );
};

export const formatCommaAndDotForBalance = (
  value: number | string,
  decimal = 4,
) => {
  if (!value) return "0";

  const decimalNumberFormatted = formatCustomDecimalNoRounded(value, decimal);

  return numberWithComma(Number(decimalNumberFormatted));
};

export const formatHash = (hash: string, jump = 10) => {
  if (!hash) return "";

  return `${hash.slice(0, jump)}...${hash.slice(
    hash.length - jump,
    hash.length,
  )}`;
};

export const formatContentWithEllipsis = (content: string, limit = 100) => {
  if (!content) return "";
  const dots = "...";
  if (content.length > limit) {
    content = content.substring(0, limit) + dots;
  }

  return content;
};
