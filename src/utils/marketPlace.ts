import { marketPlaceCurrenyList } from "@/constants/marketPlace";
import { MarketPlaceCurrency } from "@/types/marketPlace";
import { EToken } from "@/types/web3";
import { ACCEPTED_CURRENCY } from "@/types/profile";

export const genCurrencyDisplay = (currency: MarketPlaceCurrency) => {
  return (
    marketPlaceCurrenyList.find((item) => item.value === currency)?.name || ""
  );
};

export const parseCurrencyToEToken = (currency: string): EToken => {
  switch (currency) {
    case MarketPlaceCurrency.Usdt:
    case ACCEPTED_CURRENCY.USDT:
      return EToken.USDT;

    case MarketPlaceCurrency.Wvpc:
    case ACCEPTED_CURRENCY.WVPC:
      return EToken.WVPC;

    case ACCEPTED_CURRENCY.USDV:
      return EToken.USDV;

    default:
      return EToken.USDT;
  }
};
