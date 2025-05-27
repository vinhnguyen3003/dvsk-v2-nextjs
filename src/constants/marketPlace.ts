import { MarketPlaceCurrency } from "@/types/marketPlace";

export const DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE = 0.425;
export const DEFAULT_USDT_GIFT_RATE = 200;
export const MAXIMUM_GIFTBOX_AMOUNT = 5;
export const USDV_DISPLAY_NAME = "USDv";

export const marketPlaceCurrenyList = [
  {
    name: USDV_DISPLAY_NAME,
    value: MarketPlaceCurrency.Usdt,
  },
  {
    name: "WVPC",
    value: MarketPlaceCurrency.Wvpc,
  },
];
