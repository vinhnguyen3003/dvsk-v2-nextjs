import React from "react";
import { useAccount } from "wagmi";
import CopyButton from "@/components/commons/CopyButton";
import { formatHash } from "@/utils/format";

const WalletAddressDisplay = () => {
  const { address } = useAccount();

  return (
    <div className="flex h-10 items-center justify-between rounded-md border border-solid border-[#BF0D0D] px-3">
      <span className="text-xl text-[#6B0E01]">
        {formatHash(address as string)}
      </span>
      <CopyButton value={address} />
    </div>
  );
};

export default WalletAddressDisplay;
