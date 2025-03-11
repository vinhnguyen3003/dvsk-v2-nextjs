"use client";

import { useAccount } from "wagmi";
import { Loader2 } from "lucide-react";
import { useReCaptcha } from "next-recaptcha-v3";
import { signMessage } from "@wagmi/core";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/Accordion";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { toast } from "@/hooks/useToast";
import { useConnectorByName } from "@/pkgs/augmentlab-wallet-connector/connector";
import { useAugmentlabsWalletContext } from "@/pkgs/augmentlab-wallet-connector/context";
import { swapRubyServices } from "@/services/SwapRubyServices";
import { generateUUID } from "@/utils";
import { config } from "@/wagmi/config";
import { isProduction } from "@/constants/commons";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { Button } from "@/components/ui/Button";

declare const window: any;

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

    try {
      setProfileProps({ swapRubyLoading: true });

      const signature = await signMessage(config, {
        account: userAddress,
        message: "",
      });

      const captchaToken = await executeRecaptcha("deposit_ruby");

      const data = await swapRubyServices.depositRuby({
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
    } catch (error) {
      if (!isProduction) console.error(error);
      toast({
        status: "error",
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
      });
    }
    setProfileProps({ swapRubyLoading: false });
  };

  return (
    <Accordion type="single" collapsible>
      <AccordionItem value="item-1">
        <AccordionTrigger
          disableIcon={true}
          className="flex w-full cursor-pointer flex-col items-center justify-center text-sm font-semibold text-[#6B0E01] lg:!text-lg"
        >
          Xác minh mã giao dịch?
        </AccordionTrigger>
        <AccordionContent className="flex flex-col items-center justify-center gap-3">
          <label htmlFor="txHash" className="text-base lg:!text-xl">
            Mã giao dịch:
          </label>
          <input
            id="txHash"
            placeholder="Vui lòng nhập mã giao dịch"
            value={verifyTxHash}
            className="h-10 w-full rounded-[4px] border border-solid px-2 outline-none focus-visible:ring-0 lg:!w-1/3"
            onChange={handleChangeVerifyHash}
          />
          <Button
            disabled={swapRubyLoading}
            onClick={handleVerifyHash}
            className="bg-red w-full md:!w-fit lg:!px-8 lg:!py-2"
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
  );
};

export default VerifyTxHashPanel;
