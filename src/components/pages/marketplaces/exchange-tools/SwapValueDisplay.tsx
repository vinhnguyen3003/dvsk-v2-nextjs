import React, { useMemo } from "react";
import { Input } from "@/components/ui/Input";
import { useAppSelector } from "@/hooks/store";
import { MarketPlaceCurrency } from "@/types/marketPlace";
import { genCurrencyDisplay } from "@/utils/marketPlace";
import { formatCommaAndDotForBalance } from "@/utils/format";
import { DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE } from "@/constants/marketPlace";

const SwapValueDisplay = () => {
  const selectedCurrency = useAppSelector(
    (state) => state.marketPlace.selectedCurrency,
  );
  const currencyInputValue = useAppSelector(
    (state) => state.marketPlace.currencyInputValue.trim() || "0",
  );
  const wvpcPriceRate = useAppSelector(
    (state) =>
      state.marketPlace.wvpcPriceRate || DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE,
  );

  const formattedValue = useMemo(() => {
    if (selectedCurrency === MarketPlaceCurrency.Wvpc) {
      return formatCommaAndDotForBalance(
        Number(currencyInputValue) * wvpcPriceRate,
      );
    }
    if (selectedCurrency === MarketPlaceCurrency.Usdt) {
      return formatCommaAndDotForBalance(
        Number(currencyInputValue) * (1 / wvpcPriceRate),
      );
    }
    return "0";
  }, [selectedCurrency, currencyInputValue, wvpcPriceRate]);

  const currencyDisplay = useMemo(() => {
    return genCurrencyDisplay(
      selectedCurrency === MarketPlaceCurrency.Usdt
        ? MarketPlaceCurrency.Wvpc
        : MarketPlaceCurrency.Usdt,
    );
  }, [selectedCurrency]);

  return (
    <div className="w-full rounded-md bg-[#E7EBEB] p-4 md:flex-1">
      <span className="select-none text-xl font-bold text-[#A63B2C]">
        {currencyDisplay}
      </span>
      <Input
        placeholder="0.0000"
        className="mt-4 cursor-default border-none pl-0 text-[#000500] shadow-none outline-none focus-visible:ring-0 md:text-xl"
        value={formattedValue}
        readOnly
      />
    </div>
  );
};

export default SwapValueDisplay;
