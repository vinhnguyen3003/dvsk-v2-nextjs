export const URL_GET_WVPC_PRICE_RATE =
  "https://tradingstrategy.ai/api/pair-details?exchange_slug=pancakeswap-v2&chain_slug=binance&pair_slug=wvpc-usdt";

export const checkExceptionMenuPathname = (pathname: string, link: string) => {
  return pathname === "/giftbox" && link === "/market-place";
};
