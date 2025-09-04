export const URL_GET_WVPC_PRICE_RATE_UPDATE =
  "https://chart.weex.info/v1/api/price-feeds/WVPCUSDT/current-price";

export const checkExceptionMenuPathname = (pathname: string, link: string) => {
  return pathname === "/giftbox" && link === "/market-place";
};
