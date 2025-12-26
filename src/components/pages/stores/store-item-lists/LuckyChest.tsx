import React, { useState } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useAccount } from "wagmi";
import StoreItem from "./StoreItem";
import { AcceptCurrency, IStoreCardItem } from "@/types/store";
import StorePurchaseButton from "../features/StorePurchaseButton";
import { config } from "@/wagmi/config";
import { signMessage } from "@wagmi/core";
import { genBuyLuckyChestSign } from "@/utils/signature";
import { buyLuckyChest } from "@/apis/store.api";
import { toast } from "@/hooks/useToast";
import { useBoundActions } from "@/hooks/useBoundActions";
import { generateUUID } from "@/utils";
import {
  ERROR_CODE,
  ERROR_MESSAGE,
  WEB3_ERROR_PATTERN,
} from "@/constants/message";
import { EMPTY_DISPLAY_PATTERN, isProduction } from "@/constants/commons";
import { LUCKY_CHEST_TOTAL_AMOUNT } from "@/constants/store";
import { useAppSelector } from "@/hooks/store";

const LuckyChest = ({
  label,
  itemName,
  price,
  description,
  image,
  imageBg,
  imageGradientClassName,
  quantity,
  id,
}: IStoreCardItem) => {
  const { setProfileProps, setStoreProps } = useBoundActions();
  const { address } = useAccount();
  const { executeRecaptcha } = useReCaptcha();
  const [loading, setLoading] = useState(false);
  const { rubyAmount } = useAppSelector((state) => state.profile.userData);

  const handleBuyChest = async () => {
    if (!id || price === undefined) return;

    if (rubyAmount < price) {
      toast({
        description: "Số dư không đủ",
        status: "error",
      });
      return;
    }

    setLoading(true);
    try {
      const signature = await signMessage(config, {
        account: address,
        message: genBuyLuckyChestSign({
          userAddress: address as string,
          chestId: id,
        }),
      });

      const token = await executeRecaptcha("buy_lucky_chest");

      const data = await buyLuckyChest({
        captchaToken: token,
        currency: AcceptCurrency.Ruby,
        amount: price,
        signature,
        chestId: id,
      });
      if (data?.success) {
        toast({
          description: "Mua rương may mắn thành công",
          status: "success",
        });
        setProfileProps({
          triggerFetchUserBalance: generateUUID(),
        });
        setStoreProps({
          triggerFetchLuckyChestList: generateUUID(),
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
          description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
          status: "error",
        });
      }
      if (!isProduction) {
        console.error(error);
      }
    }
    setLoading(false);
  };

  const renderActionButtons = () => {
    return (
      <StorePurchaseButton
        loading={loading}
        onClick={handleBuyChest}
        disabled={loading || quantity === 0}
        label="Mua"
      />
    );
  };

  const renderPrice = () => {
    return <div>{price}</div>;
  };

  const renderLabel = () => {
    const boughtAmount =
      quantity !== undefined
        ? LUCKY_CHEST_TOTAL_AMOUNT - quantity
        : EMPTY_DISPLAY_PATTERN;

    return (
      <div className="flex flex-wrap items-center justify-between gap-0.5">
        {label}
        <span className="text-xs font-medium text-[#6B0E01] md:text-base">
          {boughtAmount}/{LUCKY_CHEST_TOTAL_AMOUNT} Rương
        </span>
      </div>
    );
  };

  return (
    <StoreItem
      label={renderLabel()}
      itemName={itemName}
      price={price}
      description={description}
      image={image}
      imageBg={imageBg}
      imageGradientClassName={imageGradientClassName}
      renderTools={renderActionButtons()}
      renderPrice={renderPrice()}
    />
  );
};

export default LuckyChest;
