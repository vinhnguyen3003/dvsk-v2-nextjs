import { marketPlaceCurrenyList } from "@/constants/marketPlace";
import { MarketPlaceCurrency } from "@/types/marketPlace";

export const genCurrencyDisplay = (currency: MarketPlaceCurrency) => {
  return (
    marketPlaceCurrenyList.find((item) => item.value === currency)?.name || ""
  );
};
