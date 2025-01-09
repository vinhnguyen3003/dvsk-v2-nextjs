"use client";

import React from "react";
import { useAccount } from "wagmi";
import { useAppSelector } from "@/hooks/store";
import { formatCommaAndDotForBalance } from "@/utils/format";
import { genCurrencyDisplay } from "@/utils/marketPlace";
import ConnectWalletBtn from "../features/ConnectWalletBtn";

const BalanceStatistic = () => {
  const { address } = useAccount();

  const selectedCurrency = useAppSelector((state) =>
    genCurrencyDisplay(state.giftbox.selectedCurrency),
  );

  const myWalletBalance = useAppSelector((state) =>
    formatCommaAndDotForBalance(state.giftbox.myWalletBalance),
  );

  return (
    <div className="flex flex-1 justify-between gap-4 rounded-lg bg-[#F4F4ED] p-4 text-2xl shadow md:flex-col md:justify-start">
      <span className="text-xl md:text-2xl">Tổng {selectedCurrency}</span>
      {address ? (
        <span className="break-all font-bold">{myWalletBalance}</span>
      ) : (
        <ConnectWalletBtn />
      )}
    </div>
  );
};

export default BalanceStatistic;
