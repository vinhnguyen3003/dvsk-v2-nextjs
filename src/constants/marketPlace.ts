import { MarketPlaceCurrency } from "@/types/marketPlace";

export const marketPlaceCurrenyList = [
  {
    name: "USDT",
    value: MarketPlaceCurrency.Usdt,
  },
  {
    name: "WVPC",
    value: MarketPlaceCurrency.Wvpc,
  },
];

export const DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE = 0.425;
export const DEFAULT_USDT_GIFT_RATE = 200;
export const MAXIMUM_GIFTBOX_AMOUNT = 5;
