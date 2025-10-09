"use client";

import { Loader2 } from "lucide-react";
import { useReCaptcha } from "next-recaptcha-v3";
import { ChangeEvent, useEffect, useState } from "react";
import { useAccount, useSignMessage } from "wagmi";

import { applyReferralCode, getMyReferralInfo } from "@/apis/marketPlace.api";
import CopyButton from "@/components/commons/CopyButton";
import { Input } from "@/components/ui/Input";
import { isProduction } from "@/constants/commons";
import {
  ERROR_CODE,
  ERROR_MESSAGE,
  WEB3_ERROR_PATTERN,
} from "@/constants/message";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { cn } from "@/utils";
import { genApplyReferralSign } from "@/utils/signature";
import { useLinkWalletForLoggedInUser } from "@/hooks/useLinkWalletForLoggedInUser";

const RefCodeInput = () => {
  const { address } = useAccount();
  const { signMessageAsync } = useSignMessage();
  const { executeRecaptcha, loaded } = useReCaptcha();
  // Local state
  const [isApplyLoading, setIsApplyLoading] = useState(false);
  const [referralCodeInput, setReferralCodeInput] = useState("");
  // Redux
  const { setMarketPlaceProps } = useBoundActions();
  const refCode = useAppSelector((state) => state.marketPlace.refCode);

  const profile = useAppSelector((state) => state.authentication.profile);

  const { handleLinkWalletForLoggedInUser } = useLinkWalletForLoggedInUser();

  const handleChangeInput = (e: ChangeEvent<HTMLInputElement>) => {
    setReferralCodeInput(e.target.value);
  };

  const fetchMyReferral = async () => {
    if (!address) return;
    try {
      if (!profile.userId && profile.email) {
        await handleLinkWalletForLoggedInUser(address as string);
      }

      const tokenRecaptcha = await executeRecaptcha("fetch_referral_code");

      const response = await getMyReferralInfo(address, tokenRecaptcha);

      if (response?.success) {
        setMarketPlaceProps({
          refCode: response?.data.referrerCode || "",
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleApplyRefCode = async () => {
    if (!referralCodeInput || !address || !loaded) return;

    setIsApplyLoading(true);
    try {
      const token = await executeRecaptcha("apply_referral_code");

      const signature = await signMessageAsync({
        message: genApplyReferralSign({
          userAddress: address || "",
          referralCode: referralCodeInput,
        }),
        account: address,
      });

      const data = await applyReferralCode({
        userId: address,
        token,
        referrerCode: referralCodeInput,
        signature,
      });

      if (data.success) {
        toast({
          status: "success",
          description: "Nhập mã giới thiệu thành công",
        });
        setMarketPlaceProps({
          refCode: referralCodeInput,
        });
      } else {
        toast({
          status: "error",
          description:
            ERROR_MESSAGE[data.code] || ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        });
      }
      /* eslint-disable */
    } catch (error: any) {
      if (!isProduction) console.log(error);
      if (
        error.message.includes(WEB3_ERROR_PATTERN.USER_REJECTED_THE_REQUEST)
      ) {
        toast({
          description: "Bạn đã từ chối yêu cầu.",
          status: "error",
        });
      } else {
        toast({
          status: "error",
          description: "Nhập mã giới thiệu thất bại",
        });
      }
    }
    setIsApplyLoading(false);
  };

  useEffect(() => {
    if (address && loaded) {
      fetchMyReferral();
    }
  }, [address, loaded]);

  return (
    <div className="flex flex-1 flex-col gap-1">
      <span className="text-base text-[#000500]">Nhập mã giới thiệu</span>
      <div className="relative flex h-10 overflow-hidden rounded border border-solid border-[#BF0D0D]">
        <Input
          className="h-full w-2/3 border-none text-[#000500] shadow-none outline-none focus-visible:ring-0 md:text-xl"
          value={refCode || referralCodeInput}
          onChange={handleChangeInput}
          readOnly={refCode?.length > 0}
        />
        {refCode?.length > 0 ? (
          <CopyButton
            className="absolute right-2 top-3 lg:!top-1/2 lg:!-translate-y-1/2"
            value={refCode}
          />
        ) : (
          <div
            className={cn(
              "flex h-full w-1/3 min-w-fit cursor-pointer select-none items-center justify-center bg-[#BF0D0D] px-2 text-base text-whiteBase hover:opacity-80",
              (!referralCodeInput || isApplyLoading) &&
                "pointer-events-none opacity-50",
            )}
            onClick={handleApplyRefCode}
          >
            Xác nhận
            {isApplyLoading && (
              <Loader2 className="ml-2 h-4 w-4 animate-spin" />
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default RefCodeInput;
