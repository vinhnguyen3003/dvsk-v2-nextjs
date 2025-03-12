"use client";

import React from "react";
import { useAccount } from "wagmi";
import ExchangeHistoryList from "./ExchangeHistoryList";
import { useAppSelector } from "@/hooks/store";

const ExchangeHistory = () => {
  const { address } = useAccount();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  if (!address || !isConnectedWallet) return;

  return (
    <div className="mt-8 flex w-full flex-col justify-between gap-4 rounded-lg border border-solid border-[#A2AFB1] bg-[#F4F4ED] p-4 pt-4 md:p-6">
      <div className="text-center text-xl font-bold text-[#000500] md:text-3xl">
        Lịch sử
      </div>
      <ExchangeHistoryList />
    </div>
  );
};

export default ExchangeHistory;
