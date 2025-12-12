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
        className={cn("!bg-white", "border border-solid border-neutral-100")}
      />

      <div>
        <p className="text-neutral500 text-sm font-semibold lg:text-base">
          Address
        </p>
        <div className="mb-3 mt-2 flex gap-1">
          <p className="break-all text-sm font-medium leading-normal text-white lg:text-base">
            {address}
          </p>

          <CopyButton
            value={address}
            className="text-primary300 text-base lg:text-xl"
          />
        </div>
        <p className="text-xs font-medium leading-normal text-white lg:text-sm">
          Contract address ending with....
          <i className="text-primary300">{address.slice(-4)}</i>
        </p>
      </div>
    </div>
  );
};

export default DepositQRBox;
