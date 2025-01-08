"use client";

import React from "react";
import Image from "next/image";
import { useAccount } from "wagmi";
import WalletAddressDisplay from "./WalletAddressDisplay";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import ConnectWalletBtn from "../features/ConnectWalletBtn";

const WalletInformation = () => {
  const { address } = useAccount();

  return (
    <div className="flex flex-1 flex-col justify-between gap-6 rounded-lg border border-solid border-[#A2AFB1] bg-[#F4F4ED] p-4 md:gap-8">
      <div className="flex items-center justify-between">
        <span className="text-xl font-bold text-[#000500] md:text-2xl">
          Liên kết ví để nhận quà
        </span>
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/icons/unsold-gift.svg`}
          alt="gift"
          width={30}
          height={30}
          className="h-6 w-6 md:h-7 md:w-7"
        />
      </div>
      {address ? <WalletAddressDisplay /> : <ConnectWalletBtn />}
    </div>
  );
};

export default WalletInformation;
