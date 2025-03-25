"use client";

import { signMessage } from "@wagmi/core";
import { Loader2 } from "lucide-react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useAccount } from "wagmi";

import { depositRuby } from "@/apis/swapRuby.api";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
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
import { generateUUID } from "@/utils";
import { genDepositCryptoSign } from "@/utils/signature";
import { config } from "@/wagmi/config";
import { SYSTEM_CONFIG } from "@/types/profile";

const VerifyTxHashPanel = () => {
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { address: userAddress } = useAccount();
  // Redux
  const { setProfileProps, updateSwapToRuby, setWalletConnectProps } =
    useBoundActions();
  const verifyTxHash = useAppSelector((state) => state.profile.verifyTxHash);
  const swapRubyLoading = useAppSelector(
    (state) => state.profile.swapRubyLoading,
  );
  const disableSwapRuby = useAppSelector(
    (state) => state.profile.wvpcToRubyRate === 0,
  );
  const disableDeposit = useAppSelector((state) => {
    const depositConfig = state.profile.systemConfig.find(
      (config) => config.name === SYSTEM_CONFIG.DEPOSIT,
    );
    if (depositConfig) {
      return !depositConfig?.metadata?.depositEnabled;
    } else {
      return true;
    }
  });

  const handleChangeVerifyHash = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProfileProps({ verifyTxHash: e.target.value });
  };

  const handleVerifyHash = async () => {
    if (!loaded) return;
    if (!userAddress) {
      setWalletConnectProps({ isOpenModalConnectWallet: true });
      return;
    }
    if (verifyTxHash === "") {
      toast({
        status: "error",
        description: "Vui lòng nhập địa chỉ giao dịch",
      });
      return;
    }

    if (swapRubyLoading || disableSwapRuby || disableDeposit) return;

    try {
      setProfileProps({ swapRubyLoading: true });

      const signature = await signMessage(config, {
        account: userAddress,
        message: genDepositCryptoSign({
          txHash: verifyTxHash,
          userAddress,
        }),
      });

      const captchaToken = await executeRecaptcha("deposit_ruby");

      const data = await depositRuby({
        userAddress,
        txHash: verifyTxHash,
        signature,
        captchaToken,
      });
      if (data?.success) {
        toast({
          status: "success",
          description: "Xác thực giao dịch thành công",
        });
        setProfileProps({
          triggerFetchUserBalance: generateUUID(),
          verifyTxHash: "",
        });
        updateSwapToRuby({ vpc: 0, ruby: 0 });
      } else {
        toast({
          status: "error",
          description: ERROR_MESSAGE[data?.code || ERROR_CODE.TRY_AGAIN],
        });
      }
      /* eslint-disable */
    } catch (error: any) {
      if (!isProduction) console.error(error);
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
          description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        });
      }
    }
    setProfileProps({ swapRubyLoading: false });
  };

  return (
    !disableDeposit && (
      <Accordion type="single" collapsible>
        <AccordionItem value="item-1" className="inline">
          <AccordionTrigger
            disableIcon={true}
            className="mx-auto w-full flex-grow-0 cursor-pointer flex-col items-center justify-center whitespace-nowrap text-sm font-semibold text-[#6B0E01] lg:!text-lg"
          >
            Xác minh mã giao dịch?
          </AccordionTrigger>
          <AccordionContent className="flex flex-col items-center justify-center gap-3">
            <label htmlFor="txHash" className="text-base lg:!text-xl">
              Mã giao dịch:
            </label>
            <Input
              id="txHash"
              placeholder="Vui lòng nhập mã giao dịch"
              value={verifyTxHash}
              className="h-10 w-full rounded-[4px] border border-solid px-2 outline-none focus-visible:ring-0 md:text-lg lg:w-1/3"
              onChange={handleChangeVerifyHash}
            />
            <Button
              disabled={swapRubyLoading || disableSwapRuby}
              variant="primary"
              onClick={handleVerifyHash}
              className="w-full lg:w-fit lg:px-8 lg:py-2"
            >
              {swapRubyLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                "Xác minh"
              )}
            </Button>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    )
  );
};

export default VerifyTxHashPanel;
