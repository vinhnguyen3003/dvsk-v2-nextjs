"use client";

import React, { useMemo } from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { MarketPlaceCurrency } from "@/types/marketPlace";
import { genCurrencyDisplay } from "@/utils/marketPlace";
import {
  DEFAULT_USDT_GIFT_RATE,
  DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE,
} from "@/constants/marketPlace";
import { formatCommaAndDotForBalance } from "@/utils/format";

const GiftExchangeRateDisplay = () => {
  const selectedCurrency = useAppSelector(
    (state) => state.marketPlace.selectedCurrency,
  );

  const wvpcPriceRate = useAppSelector(
    (state) =>
      state.marketPlace.wvpcPriceRate || DEFAULT_USDT_TO_WVPC_EXCHANGE_RATE,
  );

  const formattedValue = useMemo(() => {
    if (selectedCurrency === MarketPlaceCurrency.Wvpc) {
      return formatCommaAndDotForBalance(
        DEFAULT_USDT_GIFT_RATE * (1 / wvpcPriceRate),
        2,
      );
    }
    if (selectedCurrency === MarketPlaceCurrency.Usdt) {
      return DEFAULT_USDT_GIFT_RATE;
    }
    return "0";
  }, [wvpcPriceRate, selectedCurrency]);

  const currencyDisplay = useMemo(() => {
    return genCurrencyDisplay(selectedCurrency);
  }, [selectedCurrency]);

  return (
    <div className="flex items-center gap-1 text-lg font-bold text-[#6B0E01] md:text-2xl">
      <span>1</span>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/icons/unsold-gift.svg`}
        alt="gift"
        width={30}
        height={30}
        className="h-6 w-6 md:h-7 md:w-7"
      />
      <span>=</span>
      <span>
        {formattedValue} {currencyDisplay}
      </span>
    </div>
  );
};

export default GiftExchangeRateDisplay;
