"use client";

import React, { useMemo } from "react";
import { MarketPlaceCurrency } from "@/types/marketPlace";
import { useAppSelector } from "@/hooks/store";
import { genCurrencyDisplay } from "@/utils/marketPlace";
import { DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE } from "@/constants/marketPlace";
import { formatCommaAndDotForBalance } from "@/utils/format";

const ExchangeRateDisplay = () => {
  const selectedCurrency = useAppSelector(
    (state) => state.marketPlace.selectedCurrency,
  );
  const wvpcPriceRate = useAppSelector(
    (state) =>
      state.marketPlace.wvpcPriceRate || DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE,
  );

  const swapRateValue = useMemo(() => {
    if (selectedCurrency === MarketPlaceCurrency.Wvpc) {
      return formatCommaAndDotForBalance(wvpcPriceRate);
    }
    if (selectedCurrency === MarketPlaceCurrency.Usdt) {
      return formatCommaAndDotForBalance(1 / wvpcPriceRate);
    }
    return "0";
  }, [selectedCurrency, wvpcPriceRate]);

  return (
    <div className="text-base font-semibold md:text-2xl">
      1 {genCurrencyDisplay(selectedCurrency)}= {swapRateValue} 
      {genCurrencyDisplay(
        selectedCurrency === MarketPlaceCurrency.Usdt
          ? MarketPlaceCurrency.Wvpc
          : MarketPlaceCurrency.Usdt,
      )}
    </div>
  );
};

export default ExchangeRateDisplay;
