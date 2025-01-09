import { marketPlaceCurrenyList } from "@/constants/marketPlace";
import { MarketPlaceCurrency } from "@/types/marketPlace";
import { EToken } from "@/types/web3";

export const genCurrencyDisplay = (currency: MarketPlaceCurrency) => {
  return (
    marketPlaceCurrenyList.find((item) => item.value === currency)?.name || ""
  );
};

export const parseCurrencyToEToken = (
  currency: MarketPlaceCurrency,
): EToken => {
  switch (currency) {
    case MarketPlaceCurrency.Usdt:
      return EToken.USDT;
    case MarketPlaceCurrency.Wvpc:
      return EToken.WVPC;
    default:
      return EToken.USDT;
  }
};
