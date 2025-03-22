"use client";

import React, { useState } from "react";
import { useAccount } from "wagmi";
import { useReCaptcha } from "next-recaptcha-v3";
import { parseUnits } from "viem";
import { Button } from "@/components/ui/Button";
import { useAppSelector } from "@/hooks/store";
import {
  signMessage,
  waitForTransactionReceipt,
  writeContract,
} from "@wagmi/core";
import { config } from "@/wagmi/config";
import { genBuyGifboxSign, genLockGiftboxSign } from "@/utils/signature";
import { buyGiftbox, lockGiftbox } from "@/apis/giftbox.api";
import { isProduction } from "@/constants/commons";
import { toast } from "@/hooks/useToast";
import { parseCurrencyToEToken } from "@/utils/marketPlace";
import { MarketPlaceCurrency } from "@/types/marketPlace";
import {
  DEFAULT_USDT_GIFT_RATE,
  MAXIMUM_GIFTBOX_AMOUNT,
} from "@/constants/marketPlace";
import abiUsdtToken from "@/wagmi/abis/token.json";
import {
  CONTRACT_ADDRESS,
  E_NETWORK_ID,
  FUNCTION_NAME,
  MINIMUM_TX_CONFIRMATION,
} from "@/constants/web3";
import { generateUUID } from "@/utils";
import { useBoundActions } from "@/hooks/useBoundActions";
import {
  ERROR_CODE,
  ERROR_MESSAGE,
  WEB3_ERROR_PATTERN,
} from "@/constants/message";
import LoadingModal from "@/components/commons/LoadingModal";

const PurchaseBtn = () => {
  const { setGiftboxProps } = useBoundActions();
  const { address, chainId } = useAccount();
  const { executeRecaptcha } = useReCaptcha();
  const [isLoading, setIsLoading] = useState(false);

  const selectedGiftbox = useAppSelector(
    (state) => state.giftbox.selectedGiftbox,
  );
  const selectedCurrency = useAppSelector(
    (state) => state.giftbox.selectedCurrency,
  );
  const myWalletBalance = useAppSelector(
    (state) => state.giftbox.myWalletBalance,
  );
  const lockedGiftbox = useAppSelector((state) => state.giftbox.lockedGiftbox);
  const wvpcPriceRate = useAppSelector((state) => state.giftbox.wvpcPriceRate);
  const giftboxData = useAppSelector((state) => state.giftbox.giftboxData);
  const boughtGiftboxAmount = giftboxData?.userGiftbox?.completed.length || 0;

  const calculateGiftboxPrice = () => {
    if (!wvpcPriceRate) {
      return Infinity;
    }
    if (selectedCurrency === MarketPlaceCurrency.Usdt) {
      return DEFAULT_USDT_GIFT_RATE;
    }
    return DEFAULT_USDT_GIFT_RATE / wvpcPriceRate;
  };

  const handleLockGiftbox = async () => {
    if (!selectedGiftbox) return;

    setIsLoading(true);
    try {
      const giftboxPrice = calculateGiftboxPrice();
      if (myWalletBalance < giftboxPrice) {
        toast({
          description: "Số dư không đủ",
          status: "error",
        });
        setIsLoading(false);
        return;
      }

      const signature = await signMessage(config, {
        account: address,
        message: genLockGiftboxSign({
          boxNumber: selectedGiftbox,
          userAddress: address as string,
        }),
      });
      const token = await executeRecaptcha("lock_giftbox");
      const data = await lockGiftbox({
        userAddress: address as string,
        boxNumber: selectedGiftbox,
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
        await handleBuyGiftbox();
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

  const handleTransfer = async () => {
    if (!selectedGiftbox) return;

    try {
      toast({
        description: "Đang tiến hành thanh toán, vui lòng chờ",
        isHideCloseToast: true,
        status: "info",
        duration: Infinity,
      });
      const parseToken = parseCurrencyToEToken(selectedCurrency);

      const hash = await writeContract(config, {
        abi: abiUsdtToken,
        address: CONTRACT_ADDRESS[parseToken][
          chainId as E_NETWORK_ID
        ] as `0x${string}`,
        functionName: FUNCTION_NAME.TRANSFER,
        chainId: chainId as E_NETWORK_ID,
        args: [
          CONTRACT_ADDRESS.DVSK[chainId as E_NETWORK_ID],
          parseUnits(String(calculateGiftboxPrice()), 18),
        ],
      });

      const transactionReceipt = await waitForTransactionReceipt(config, {
        hash,
        confirmations: MINIMUM_TX_CONFIRMATION,
      });

      if (transactionReceipt) {
        const signature = await signMessage(config, {
          account: address,
          message: genBuyGifboxSign({
            boxNumber: selectedGiftbox,
            userAddress: address as string,
            txHash: transactionReceipt.transactionHash,
          }),
        });
        const token = await executeRecaptcha("buy_giftbox");

        const data = await buyGiftbox({
          userAddress: address as string,
          boxNumber: selectedGiftbox,
          signature,
          amount: String(calculateGiftboxPrice()),
          currency: parseCurrencyToEToken(selectedCurrency),
          token,
          txHash: transactionReceipt.transactionHash,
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
          });
        } else {
          toast({
            status: "error",
            description: ERROR_MESSAGE[data.code || ERROR_CODE.TRY_AGAIN],
          });
        }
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
          description: "Mua hộp quà thất bại",
          status: "error",
        });
      }

      if (!isProduction) console.log(error);
    }
  };

  const handleBuyGiftbox = async () => {
    setIsLoading(true);
    try {
      const giftboxPrice = calculateGiftboxPrice();
      if (myWalletBalance < giftboxPrice) {
        toast({
          description: "Số dư không đủ",
          status: "error",
        });
        setIsLoading(false);
        return;
      }

      await handleTransfer();
    } catch (error) {
      if (!isProduction) console.log(error);
      toast({
        description: "Mua hộp quà thất bại",
        status: "error",
      });
    }
    setIsLoading(false);
  };

  const handleClickButton = () => {
    if (lockedGiftbox) {
      handleBuyGiftbox();
      return;
    }
    if (selectedGiftbox) {
      handleLockGiftbox();
    }
  };

  const isDisableButton =
    !selectedGiftbox || isLoading || giftboxData?.isUserLocked;

  if (boughtGiftboxAmount >= MAXIMUM_GIFTBOX_AMOUNT) return null;

  return (
    <>
      <Button
        loading={isLoading}
        disabled={isDisableButton}
        variant="primary"
        size="auto"
        className="mx-auto w-fit min-w-[180px]"
        onClick={handleClickButton}
      >
        {lockedGiftbox ? "Thanh toán" : "Mua"}
      </Button>
      <LoadingModal open={isLoading} onOpenChange={setIsLoading} />
    </>
  );
};

export default PurchaseBtn;
