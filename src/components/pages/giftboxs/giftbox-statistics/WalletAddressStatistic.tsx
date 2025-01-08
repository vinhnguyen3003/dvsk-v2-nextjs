"use client";

import React from "react";
import { useAccount } from "wagmi";
import ConnectWalletBtn from "../features/ConnectWalletBtn";
import CopyButton from "@/components/commons/CopyButton";
import { formatHash } from "@/utils/format";

const WalletAddressStatistic = () => {
  const { address } = useAccount();

  const formatedAddress = formatHash(address as string, 5);

  return (
    <div className="flex flex-1 flex-col gap-4 rounded-lg bg-[#F4F4ED] p-4 text-2xl shadow">
      <span className="text-xl md:text-2xl">Địa chỉ ví</span>
      {address ? (
        <div className="flex h-10 items-center justify-between rounded-md border border-solid border-[#6B7F82] px-3">
          <span className="text-xl text-[#000500]">{formatedAddress}</span>
          <CopyButton value={address} />
        </div>
      ) : (
        <ConnectWalletBtn />
      )}
    </div>
  );
};

export default WalletAddressStatistic;
