"use client";

import React, { ChangeEvent, useState } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { Loader2 } from "lucide-react";
import { useAccount } from "wagmi";
import { Input } from "@/components/ui/Input";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useAppSelector } from "@/hooks/store";
import { cn } from "@/utils";
import { isProduction } from "@/constants/commons";
import { toast } from "@/hooks/useToast";
import { applyReferralCode } from "@/apis/marketPlace.api";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";

const RefCodeInput = () => {
  const { address } = useAccount();
  const [isApplyLoading, setIsApplyLoading] = useState(false);
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { setMarketPlaceProps } = useBoundActions();
  const refCodeInp = useAppSelector((state) => state.marketPlace.refCodeInp);
  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    setMarketPlaceProps({
      refCodeInp: e.target.value,
    });
  };

  const handleApplyRefCode = async () => {
    if (!refCodeInp || !address || !loaded) return;

    setIsApplyLoading(true);
    try {
      const token = await executeRecaptcha("form_submit");

      const data = await applyReferralCode({
        userId: address,
        token,
        referrerCode: refCodeInp,
      });

      if (data.success) {
        toast({
          status: "success",
          description: "Nhập mã giới thiệu thành công",
        });
        setMarketPlaceProps({
          refCodeInp: "",
        });
      } else {
        toast({
          status: "error",
          description: `${ERROR_MESSAGE[data.code] || ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN]}`,
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
      toast({
        status: "error",
        description: "Nhập mã giới thiệu thất bại",
      });
    }
    setIsApplyLoading(false);
  };

  return (
    <div className="flex flex-1 flex-col gap-1">
      <span className="text-base text-[#000500]">Nhập mã giới thiệu</span>
      <div className="flex h-10 overflow-hidden rounded border border-solid border-[#BF0D0D]">
        <Input
          className="h-full w-2/3 border-none text-[#000500] shadow-none outline-none focus-visible:ring-0 md:text-xl"
          value={refCodeInp}
          onChange={handleChangeInput}
        />
        <div
          className={cn(
            "flex h-full w-1/3 min-w-fit cursor-pointer select-none items-center justify-center bg-[#BF0D0D] px-2 text-base text-whiteBase hover:opacity-80",
            (!refCodeInp || isApplyLoading) && "pointer-events-none opacity-50",
          )}
          onClick={handleApplyRefCode}
        >
          Xác nhận
          {isApplyLoading && <Loader2 className="ml-2 h-4 w-4 animate-spin" />}
        </div>
      </div>
    </div>
  );
};

export default RefCodeInput;
