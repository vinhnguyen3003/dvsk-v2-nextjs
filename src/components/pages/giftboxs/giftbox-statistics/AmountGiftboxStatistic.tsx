"use client";

import React from "react";
import { useAccount } from "wagmi";
import ConnectWalletBtn from "../features/ConnectWalletBtn";
import { useAppSelector } from "@/hooks/store";
import { MAXIMUM_GIFTBOX_AMOUNT } from "@/constants/marketPlace";

const AmountGiftboxStatistic = () => {
  const { address } = useAccount();
  const giftboxData = useAppSelector((state) => state.giftbox.giftboxData);

  return (
    <div className="flex flex-1 justify-between gap-4 rounded-lg bg-[#F4F4ED] p-4 text-2xl shadow md:flex-col md:justify-start">
      <span className="text-xl md:text-2xl">Đã mua</span>
      {address ? (
        <span className="font-bold">
          {giftboxData?.userGiftbox?.completed.length || 0}/
          {MAXIMUM_GIFTBOX_AMOUNT}
        </span>
      ) : (
        <ConnectWalletBtn />
      )}
    </div>
  );
};

export default AmountGiftboxStatistic;
