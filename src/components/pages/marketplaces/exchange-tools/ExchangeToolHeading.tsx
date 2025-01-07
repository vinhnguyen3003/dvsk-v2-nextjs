"use client";

import React, { useMemo } from "react";
import { useAppSelector } from "@/hooks/store";
import { MarketPlaceCurrency } from "@/types/marketPlace";
import { genCurrencyDisplay } from "@/utils/marketPlace";

const ExchangeToolHeading = () => {
  const selectedCurrency = useAppSelector(
    (state) => state.marketPlace.selectedCurrency,
  );

  const headingDisplay = useMemo(() => {
    return `Quy đổi ${genCurrencyDisplay(selectedCurrency)} sang ${genCurrencyDisplay(
      selectedCurrency === MarketPlaceCurrency.Usdt
        ? MarketPlaceCurrency.Wvpc
        : MarketPlaceCurrency.Usdt,
    )}`;
  }, [selectedCurrency]);

  return (
    <div className="text-left text-xl font-bold text-[#000500] md:text-center md:text-3xl">
      {headingDisplay}
    </div>
  );
};

export default ExchangeToolHeading;
