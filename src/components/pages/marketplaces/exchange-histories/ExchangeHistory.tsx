"use client";

import React from "react";
import { useAccount } from "wagmi";
import ExchangeHistoryList from "./ExchangeHistoryList";

const ExchangeHistory = () => {
  const { address } = useAccount();

  if (!address) return;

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
