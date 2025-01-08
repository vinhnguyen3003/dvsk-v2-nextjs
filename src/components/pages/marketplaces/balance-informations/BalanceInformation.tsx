"use client";

import React from "react";
import CurrencyToggle from "./CurrencyToggle";
import ConnectWalletBtn from "../features/ConnectWalletBtn";
import { useAppSelector } from "@/hooks/store";
import { genCurrencyDisplay } from "@/utils/marketPlace";

const BalanceInformation = () => {
  const selectedCurrency = useAppSelector(
    (state) => state.marketPlace.selectedCurrency,
  );

  return (
    <div className="flex flex-1 flex-col justify-between gap-6 rounded-lg border border-solid border-[#A2AFB1] bg-[#F4F4ED] p-4 md:gap-8">
      <div className="flex items-center justify-between">
        <span className="text-xl font-bold text-[#000500] md:text-2xl">
          Tổng {genCurrencyDisplay(selectedCurrency)}
        </span>
        <CurrencyToggle />
      </div>
      <ConnectWalletBtn />
    </div>
  );
};

export default BalanceInformation;
