import React, { useState } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useAccount } from "wagmi";
import { Button } from "@/components/ui/Button";
import { useAppSelector } from "@/hooks/store";
import { toast } from "@/hooks/useToast";
import { isProduction } from "@/constants/commons";
import { signMessage } from "@wagmi/core";
import { genBuyGifboxSign } from "@/utils/signature";
import { buyGiftbox } from "@/apis/giftbox.api";
import { config } from "@/wagmi/config";
import { parseCurrencyToEToken } from "@/utils/marketPlace";

const TrxConfirmBtn = () => {
  const { address } = useAccount();
  const { executeRecaptcha } = useReCaptcha();
  const [isLoading, setIsLoading] = useState(false);
  const giftboxHashInput = useAppSelector(
    (state) => state.giftbox.giftboxHashInput,
  );
  const giftboxNoInput = useAppSelector((state) =>
    Number(state.giftbox.giftboxNoInput),
  );
  const giftboxList = useAppSelector((state) => state.giftbox.giftboxList);
  const selectedCurrency = useAppSelector(
    (state) => state.giftbox.selectedCurrency,
  );

  const handleConfirm = async () => {
    if (!giftboxHashInput || !giftboxNoInput || !address) return;

    const parseBoxNumber = giftboxList[giftboxNoInput - 1];

    if (parseBoxNumber === undefined) {
      toast({
        description: "Hộp quà không hợp lệ",
        status: "error",
      });
      setIsLoading(false);
      return;
    }
    setIsLoading(true);
    try {
      const signature = await signMessage(config, {
        account: address,
        message: genBuyGifboxSign({
          boxNumber: parseBoxNumber,
          userAddress: address as string,
          txHash: giftboxHashInput,
        }),
      });
      const token = await executeRecaptcha("form_submit");

      const data = await buyGiftbox({
        userAddress: address as string,
        boxNumber: parseBoxNumber,
        signature,
        amount: String(0),
        currency: parseCurrencyToEToken(selectedCurrency),
        token,
        txHash: giftboxHashInput,
      });

      if (data.success && data.data.giftboxData) {
        toast({
          description: "Mua hộp quà thành công",
          status: "success",
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
    setIsLoading(false);
  };

  return (
    <Button
      variant="primary"
      size="auto"
      className="mx-auto w-fit min-w-[180px]"
      disabled={!giftboxHashInput || !giftboxNoInput || isLoading}
      loading={isLoading}
      onClick={handleConfirm}
    >
      Xác nhận
    </Button>
  );
};

export default TrxConfirmBtn;
