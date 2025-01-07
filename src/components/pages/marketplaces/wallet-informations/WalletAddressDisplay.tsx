import React from "react";
import CopyButton from "@/components/commons/CopyButton";
import { formatHash } from "@/utils/format";

const WalletAddressDisplay = () => {
  const account = "0x5976f44a317cA866420B2d6B715C7390DD41D1a9";

  return (
    <div className="flex h-10 items-center justify-between rounded-md border border-solid border-[#BF0D0D] px-3">
      <span className="text-xl text-[#6B0E01]">{formatHash(account)}</span>
      <CopyButton value={account} />
    </div>
  );
};

export default WalletAddressDisplay;
