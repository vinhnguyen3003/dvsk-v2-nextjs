import React from "react";
import { cn } from "@/utils";
import { useBoundActions } from "@/hooks/useBoundActions";
import { MarketPlaceCurrency } from "@/types/marketPlace";
import { marketPlaceCurrenyList } from "@/constants/marketPlace";
import { useAppSelector } from "@/hooks/store";

const CurrencyToggle = () => {
  const { setMarketPlaceProps } = useBoundActions();
  const selectedCurrency = useAppSelector(
    (state) => state.marketPlace.selectedCurrency,
  );

  const handleSwitchCurrency = (value: MarketPlaceCurrency) => {
    setMarketPlaceProps({
      selectedCurrency: value,
    });
  };

  return (
    <div className="inline-flex h-8 w-[140px] cursor-pointer rounded-2xl bg-[#6B0E01] p-[2px] md:h-10 md:w-[160px]">
      {marketPlaceCurrenyList.map((currency) => (
        <div
          key={currency.value}
          className={cn(
            "flex h-full flex-1 select-none items-center justify-center rounded-2xl text-sm font-bold text-[#D9DFE0] md:text-base",
            selectedCurrency === currency.value &&
              "bg-[#DCA72A] text-[#6B0E01]",
          )}
          onClick={() => handleSwitchCurrency(currency.value)}
        >
          {currency.name}
        </div>
      ))}
    </div>
  );
};

export default CurrencyToggle;
