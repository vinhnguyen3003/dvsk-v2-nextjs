"use client";

import { useReCaptcha } from "next-recaptcha-v3";
import { useEffect, useState } from "react";
import { useAccount, useSignMessage } from "wagmi";

import { applyReferralCode, getMyReferralInfo } from "@/apis/marketPlace.api";
import CopyButton from "@/components/commons/CopyButton";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { DEFAULT_PARTNER, isProduction } from "@/constants/commons";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { cn } from "@/utils";
import { genApplyReferralSign } from "@/utils/signature";
import { useAppSelector } from "@/hooks/store";
import { useLinkWalletForLoggedInUser } from "@/hooks/useLinkWalletForLoggedInUser";

const UserReferralPanel = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { signMessageAsync } = useSignMessage();
  const { address } = useAccount();
  // Local state
  const [isLoading, setIsLoading] = useState(false);
  const [myReferral, setMyReferral] = useState<string>("");
  const [referrerCode, setReferrerCode] = useState<string>("");
  const [referrerInput, setReferrerInput] = useState<string>("");
  const [isOriginPartner, setIsOriginPartner] = useState<boolean | undefined>(
    undefined,
  );
  // Redux
  const { setWalletConnectProps } = useBoundActions();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const profile = useAppSelector((state) => state.authentication.profile);

  const { handleLinkWalletForLoggedInUser } = useLinkWalletForLoggedInUser();

  const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = event.target.value;
    setReferrerInput(inputValue);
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
        setMyReferral(response?.data.code);
        setReferrerCode(response?.data.referrerCode);
        setIsOriginPartner(response?.data.origin === DEFAULT_PARTNER);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const applyReferrerCode = async () => {
    if (!address) {
      setWalletConnectProps({ isOpenModalConnectWallet: true });
      return;
    }
    if (!referrerInput || !loaded) return;
    try {
      setIsLoading(true);
      const tokenRecaptcha = await executeRecaptcha("apply_referral_code");

      const signature = await signMessageAsync({
        message: genApplyReferralSign({
          userAddress: address || "",
          referralCode: referrerInput,
        }),
        account: address,
      });

      const data = await applyReferralCode({
        token: tokenRecaptcha,
        userId: address as string,
        referrerCode: referrerInput,
        signature,
      });

      if (data?.success) {
        toast({
          status: "success",
          description: "Thêm mã giới thiệu thành công",
        });
        setReferrerCode(referrerInput);
      } else {
        toast({
          status: "error",
          description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
        });
      }

      setIsLoading(false);
    } catch (error) {
      toast({
        status: "error",
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
      });
      if (!isProduction) console.error(error);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (address && loaded && isConnectedWallet) {
      fetchMyReferral();
    }
  }, [address, loaded, isConnectedWallet]);

  return (
    <div className="flex w-full flex-[2_1_0] flex-col items-center justify-center gap-4 rounded-2xl bg-white p-6 lg:flex-row">
      <div className="w-full space-y-2">
        <h3 className="font-garamond text-base font-medium">
          Mã giới thiệu của bạn
        </h3>
        <div className="relative h-full w-full">
          <Input
            placeholder="Nhập mã giới thiệu"
            value={myReferral}
            readOnly
            className="h-10 w-full rounded-[4px] border border-solid border-[#BF0D0D] text-base focus-visible:ring-0 lg:text-lg"
          />
          <CopyButton
            className="absolute right-2 top-3 lg:!top-1/2 lg:!-translate-y-1/2"
            value={myReferral}
          />
        </div>
      </div>
      {!isOriginPartner && (
        <div className="w-full space-y-2">
          <h3 className="text-base font-medium">Nhập mã giới thiệu</h3>
          <div
            className={cn(
              "relative flex h-fit w-full items-center justify-center rounded-[4px] border border-solid border-[#BF0D0D]",
              !referrerCode && "border-r-0",
            )}
          >
            <Input
              placeholder="Nhập mã giới thiệu"
              className="h-10 w-full rounded-[4px] border-none px-2 text-base outline-none focus-visible:ring-0 lg:text-lg"
              onChange={handleInputChange}
              value={referrerCode || referrerInput}
              disabled={!!referrerCode}
            />
            {!referrerCode ? (
              <Button
                variant="primary"
                onClick={applyReferrerCode}
                disabled={isLoading}
                className="h-10 w-fit whitespace-nowrap !rounded-[4px] bg-[#BF0D0D] px-4 py-[9px] text-sm enabled:hover:scale-100"
              >
                Xác nhận
              </Button>
            ) : (
              <CopyButton
                className="absolute right-2 top-3 lg:!top-1/2 lg:!-translate-y-1/2"
                value={referrerCode}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default UserReferralPanel;
