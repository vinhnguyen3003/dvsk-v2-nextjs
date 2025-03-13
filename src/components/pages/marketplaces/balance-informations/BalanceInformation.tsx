"use client";

import React from "react";
import { useAccount } from "wagmi";
import CurrencyToggle from "./CurrencyToggle";
import { useAppSelector } from "@/hooks/store";
import { genCurrencyDisplay } from "@/utils/marketPlace";
import BalanceDisplay from "./BalanceDisplay";

const BalanceInformation = () => {
  const { address } = useAccount();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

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
      {address && isConnectedWallet && <BalanceDisplay />}
    </div>
  );
};

export default BalanceInformation;
