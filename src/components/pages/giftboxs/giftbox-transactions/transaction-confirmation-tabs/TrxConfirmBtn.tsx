import React, { useState } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useAccount } from "wagmi";
import { Button } from "@/components/ui/Button";
import { useAppSelector } from "@/hooks/store";
import { toast } from "@/hooks/useToast";
import { isProduction } from "@/constants/commons";
import { signMessage } from "@wagmi/core";
import { genBuyGifboxSign, genLockGiftboxSign } from "@/utils/signature";
import { buyGiftbox, lockGiftbox } from "@/apis/giftbox.api";
import { config } from "@/wagmi/config";
import { parseCurrencyToEToken } from "@/utils/marketPlace";
import {
  DEFAULT_USDT_GIFT_RATE,
  MAXIMUM_GIFTBOX_AMOUNT,
} from "@/constants/marketPlace";
import { MarketPlaceCurrency } from "@/types/marketPlace";
import { useBoundActions } from "@/hooks/useBoundActions";
import { generateUUID } from "@/utils";
import {
  ERROR_CODE,
  ERROR_MESSAGE,
  WEB3_ERROR_PATTERN,
} from "@/constants/message";

const TrxConfirmBtn = () => {
  const { setGiftboxProps } = useBoundActions();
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
  const wvpcPriceRate = useAppSelector((state) => state.giftbox.wvpcPriceRate);
  const giftboxData = useAppSelector((state) => state.giftbox.giftboxData);
  const lockedGiftbox = useAppSelector((state) => state.giftbox.lockedGiftbox);
  const boughtGiftboxAmount = giftboxData?.userGiftbox?.completed.length || 0;

  const calculateGiftboxPrice = () => {
    if (!wvpcPriceRate) {
      return 0;
    }
    if (selectedCurrency === MarketPlaceCurrency.Usdt) {
      return DEFAULT_USDT_GIFT_RATE;
    }
    return DEFAULT_USDT_GIFT_RATE / wvpcPriceRate;
  };

  const handleConfirm = () => {
    if (!giftboxHashInput || !giftboxNoInput || !address) return;

    if (lockedGiftbox) {
      handleVerifyTrx();
      return;
    }
    handleLockGiftbox();
  };

  const handleLockGiftbox = async () => {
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
        message: genLockGiftboxSign({
          boxNumber: parseBoxNumber,
          userAddress: address as string,
        }),
      });
      const token = await executeRecaptcha("lock_giftbox");
      const data = await lockGiftbox({
        userAddress: address as string,
        boxNumber: parseBoxNumber,
        signature,
        token,
      });
      if (data.success) {
        toast({
          description: "Khóa hộp quà thành công",
          status: "success",
        });
        setGiftboxProps({
          triggerReloadGiftboxData: generateUUID(),
        });
        await handleVerifyTrx();
      } else {
        toast({
          status: "error",
          description:
            ERROR_MESSAGE[data.code] || ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        });
      }
      /* eslint-disable */
    } catch (error: any) {
      if (
        error.message.includes(WEB3_ERROR_PATTERN.USER_REJECTED_THE_REQUEST)
      ) {
        toast({
          description: "Bạn đã từ chối yêu cầu.",
          status: "error",
        });
      } else {
        toast({
          description: "Khóa hộp quà thất bại",
          status: "error",
        });
      }

      if (!isProduction) console.log(error);
    }
    setIsLoading(false);
  };

  const handleVerifyTrx = async () => {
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
      const token = await executeRecaptcha("buy_giftbox");

      const data = await buyGiftbox({
        userAddress: address as string,
        boxNumber: parseBoxNumber,
        signature,
        amount: String(calculateGiftboxPrice()),
        currency: parseCurrencyToEToken(selectedCurrency),
        token,
        txHash: giftboxHashInput,
      });

      if (data.success && data.data) {
        toast({
          description: "Mua hộp quà thành công",
          status: "success",
        });
        setGiftboxProps({
          triggerReloadGiftboxData: generateUUID(),
          isShowNftDialog: true,
          nftDialogData: data.data,
          selectedGiftbox: undefined,
          giftboxHashInput: "",
          giftboxNoInput: "",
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
      if (
        error.message.includes(WEB3_ERROR_PATTERN.USER_REJECTED_THE_REQUEST)
      ) {
        toast({
          description: "Bạn đã từ chối yêu cầu.",
          status: "error",
        });
      } else {
        toast({
          description: "Xác minh giao dịch thất bại",
          status: "error",
        });
      }
      if (!isProduction) console.log(error);
    }
    setIsLoading(false);
  };

  const isDisabledButton =
    !giftboxHashInput ||
    !giftboxNoInput ||
    isLoading ||
    giftboxData?.isUserLocked;

  if (boughtGiftboxAmount >= MAXIMUM_GIFTBOX_AMOUNT) return null;

  return (
    <>
      <Button
        variant="primary"
        size="auto"
        className="mx-auto w-fit min-w-[180px]"
        disabled={isDisabledButton}
        loading={isLoading}
        onClick={handleConfirm}
      >
        Xác nhận
      </Button>
    </>
  );
};

export default TrxConfirmBtn;
