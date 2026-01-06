"use client";

import { cn } from "@/utils";
import QRScan from "..";
import CopyButton from "../../CopyButton";
import { useAppSelector } from "@/hooks/store";
import { CryptoWalletName } from "@/types/wallet";

const DepositQRBox = () => {
  const address = useAppSelector(
    (state) =>
      state.wallet.availableCryptoWallets[CryptoWalletName.Deposit]
        ?.walletAddress,
  );

  if (!address) {
    return null;
  }

  return (
    <div className="flex gap-2 lg:gap-4">
      <QRScan
        value={address}
        className={cn(
          "!bg-white",
          "border border-solid border-[#E16857]",
          "rounded-[4px]",
        )}
      />

      <div>
        <p className="text-sm font-semibold text-neutral500 lg:text-base">
          Địa chỉ ví
        </p>
        <div className="mb-3 mt-2 flex gap-1">
          <p className="break-all text-sm font-medium leading-normal text-black lg:text-base">
            {address}
          </p>

          <CopyButton
            value={address}
            className="text-base text-primary-300 lg:text-xl"
          />
        </div>
        <p className="text-xs font-medium leading-normal text-black lg:text-base">
          Địa chỉ ví nạp kết thúc bằng...
          <i className="text-primary-300">{address.slice(-4)}</i>
        </p>
      </div>
    </div>
  );
};

export default DepositQRBox;
