"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/utils";
import { Checkbox } from "@/components/ui/Checkbox";

const ReceiveWalletTool = () => {
  const [isChecked, setIsChecked] = useState(false);

  const handleCheck = (status: boolean) => {
    setIsChecked(status);
  };

  const handleConfirm = () => {
    if (isChecked) {
      console.log("checked");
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
            "w-full",
            "transition-all duration-300 hover:scale-[1.02]",
            "border border-solid border-neutral200",
            isChecked
              ? "bg-gradient-to-b from-[#BF0D0D] to-[#6B0E01]"
              : "bg-neutral100 hover:bg-neutral100",
          )}
          onClick={handleConfirm}
          disabled={!isChecked}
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
