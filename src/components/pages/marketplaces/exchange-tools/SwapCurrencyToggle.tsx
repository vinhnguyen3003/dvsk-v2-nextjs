import React from "react";
import { ArrowRightLeft } from "lucide-react";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";
import { MarketPlaceCurrency } from "@/types/marketPlace";

const SwapCurrencyToggle = () => {
  const { setMarketPlaceProps } = useBoundActions();
  const selectedCurrency = useAppSelector(
    (state) => state.marketPlace.selectedCurrency,
  );
  const handleSwitchCurrency = () => {
    setMarketPlaceProps({
      selectedCurrency:
        selectedCurrency === MarketPlaceCurrency.Usdt
          ? MarketPlaceCurrency.Wvpc
          : MarketPlaceCurrency.Usdt,
    });
  };

  return (
    <span className="cursor-pointer" onClick={handleSwitchCurrency}>
      <ArrowRightLeft />
    </span>
  );
};

export default SwapCurrencyToggle;
