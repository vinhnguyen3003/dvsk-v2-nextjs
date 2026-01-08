"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils";
import { Checkbox } from "@/components/ui/Checkbox";

const ReceiveWalletTool = ({
  onConfirm,
  isLoading,
}: {
  onConfirm: () => void;
  isLoading?: boolean;
}) => {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheck = (status: boolean) => {
    setIsChecked(status);
  };

  const handleConfirm = () => {
    if (isChecked) {
      onConfirm();
    }
  };

  return (
    <div className="mt-2">
      <div className="mb-10 flex gap-3">
        <Checkbox
          className="h-4 w-4 rounded-sm border-[2px] border-solid border-primary data-[state=checked]:text-white lg:h-5 lg:w-5"
          checked={isChecked}
          onCheckedChange={handleCheck}
        />
        <p className="text-xs text-black lg:text-sm">
          Tôi đồng ý với các điều khoản và muốn nhận địa chỉ ví nạp mới của
          mình.
        </p>
      </div>

      <div className="flex w-full items-center justify-center">
        <Button
          className={cn(
            "h-14 w-full",
            "transition-all duration-300 hover:opacity-80",
            "border border-solid border-[#BEC7C8]",
            isChecked
              ? "bg-gradient-to-b from-[#BF0D0D] to-[#6B0E01]"
              : "bg-[#D9DFE0] hover:bg-neutral100",
          )}
          onClick={handleConfirm}
          disabled={!isChecked || isLoading}
          loading={isLoading}
        >
          <p
            className={cn(
              !isChecked ? "text-neutral500" : "text-warning100",
              "text-base font-bold",
            )}
          >
            Xác nhận & Nhận địa chỉ
          </p>
        </Button>
      </div>
    </div>
  );
};

export default ReceiveWalletTool;
