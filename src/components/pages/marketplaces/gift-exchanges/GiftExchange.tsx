"use client";

import React from "react";
import Image from "next/image";
import { useAccount } from "wagmi";
import GiftExchangeRateDisplay from "./GiftExchangeRateDisplay";
import GiftClaimBtn from "./GiftClaimBtn";
import GiftStatistic from "./GiftStatistic";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";

const GiftExchange = () => {
  const { address } = useAccount();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <div className="flex flex-1 flex-col justify-between gap-6 rounded-lg border border-solid border-[#A2AFB1] bg-[#F4F4ED] p-4 md:gap-8">
      <div className="flex items-center justify-between">
        <span className="text-xl font-bold text-[#000500] md:text-2xl">
          Đổi quà
        </span>
        <GiftExchangeRateDisplay />
      </div>
      {address && isConnectedWallet && (
        <>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/icons/unsold-gift.svg`}
            alt="gift"
            width={100}
            height={100}
            className="mx-auto mt-2 h-16 w-16 md:h-24 md:w-24"
          />
          <GiftClaimBtn />
          <GiftStatistic />
        </>
      )}
    </div>
  );
};

export default GiftExchange;
