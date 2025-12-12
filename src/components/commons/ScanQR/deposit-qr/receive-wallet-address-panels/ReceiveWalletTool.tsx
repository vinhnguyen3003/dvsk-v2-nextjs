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
          className="border-blue900 h-4 w-4 rounded-none lg:h-5 lg:w-5"
          checked={isChecked}
          onCheckedChange={handleCheck}
        />
        <p className="text-primary-white text-xs lg:text-sm lg:text-white">
          I agree to the terms and want to receive my new deposit wallet
          address.
        </p>
      </div>

      <div className="flex w-full items-center justify-center">
        <Button
          className={cn(
            "w-full max-w-[340px]",
            "bg-blue900 hover:bg-blue900 transition-all duration-300 hover:scale-[1.02]",
          )}
          onClick={handleConfirm}
          disabled={!isChecked}
        >
          Confirm & Get Address
        </Button>
      </div>
    </div>
  );
};

export default ReceiveWalletTool;
