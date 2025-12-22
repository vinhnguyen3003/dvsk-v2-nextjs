"use client";

import { cn } from "@/utils";
import QRScan from "..";
import CopyButton from "../../CopyButton";

const address = "0x5976f44a317ca866420b2d6b715c7390dd41d1a9";

const DepositQRBox = () => {
  return (
    <div className="flex gap-2 lg:gap-4">
      <QRScan
        value={address}
        className={cn(
          "!bg-white",
          "border border-solid border-primary",
          "rounded-sm",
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
          Địa chỉ liên hệ kết thúc bằng...
          <i className="text-primary-300">{address.slice(-4)}</i>
        </p>
      </div>
    </div>
  );
};

export default DepositQRBox;
