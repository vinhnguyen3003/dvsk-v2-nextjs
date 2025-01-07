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

  const swapRateDisplay = useMemo(() => {
    let swapRateValue = "0";
    if (selectedCurrency === MarketPlaceCurrency.Wvpc) {
      swapRateValue = formatCommaAndDotForBalance(wvpcPriceRate);
    } else if (selectedCurrency === MarketPlaceCurrency.Usdt) {
      swapRateValue = formatCommaAndDotForBalance(1 / wvpcPriceRate);
    }

    return `1 ${genCurrencyDisplay(selectedCurrency)}= ${swapRateValue} 
      ${genCurrencyDisplay(
        selectedCurrency === MarketPlaceCurrency.Usdt
          ? MarketPlaceCurrency.Wvpc
          : MarketPlaceCurrency.Usdt,
      )}`;
  }, [selectedCurrency, wvpcPriceRate]);

  return (
    <div className="text-base font-semibold md:text-2xl">{swapRateDisplay}</div>
  );
};

export default ExchangeRateDisplay;
