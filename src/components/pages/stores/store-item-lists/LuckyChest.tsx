import React, { useState } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { useAccount } from "wagmi";
import StoreItem from "./StoreItem";
import { IStoreCardItem } from "@/types/store";
import StorePurchaseButton from "../features/StorePurchaseButton";
import { config } from "@/wagmi/config";
import { signMessage } from "@wagmi/core";
import { genBuyChestSign } from "@/utils/signature";
import { buyChest } from "@/apis/store.api";
import { toast } from "@/hooks/useToast";
import { useBoundActions } from "@/hooks/useBoundActions";
import { generateUUID } from "@/utils";
import {
  ERROR_CODE,
  ERROR_MESSAGE,
  WEB3_ERROR_PATTERN,
} from "@/constants/message";
import { isProduction } from "@/constants/commons";
import { LUCKY_CHEST_TOTAL_AMOUNT } from "@/constants/store";

const LuckyChest = ({
  label,
  itemName,
  price,
  description,
  image,
  imageBg,
  imageGradientClassName,
}: IStoreCardItem) => {
  const { setProfileProps, setStoreProps } = useBoundActions();
  const { address } = useAccount();
  const { executeRecaptcha } = useReCaptcha();
  const [loading, setLoading] = useState(false);

  const handleBuyChest = async () => {
    setLoading(true);
    try {
      const signature = await signMessage(config, {
        account: address,
        message: genBuyChestSign({
          userAddress: address as string,
        }),
      });

      const token = await executeRecaptcha("buy_chest");

      const data = await buyChest({
        captchaToken: token,
        signature,
        userAddress: address || "",
      });
      if (data?.success) {
        toast({
          description: "Mua rương vật phẩm thành công",
          status: "success",
        });
        setProfileProps({
          triggerFetchUserBalance: generateUUID(),
          triggerFetchPurchaseSummary: generateUUID(),
        });
        setStoreProps({
          triggerFetchPurchaseAllowInfo: generateUUID(),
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
        disabled={loading}
        label="Mua"
      />
    );
  };

  const renderPrice = () => {
    return <div>{price}</div>;
  };

  const renderLabel = () => {
    return (
      <div className="flex flex-wrap items-center justify-between gap-0.5">
        {label}
        <span className="text-xs font-medium text-[#6B0E01] md:text-base">
          1/{LUCKY_CHEST_TOTAL_AMOUNT} Rương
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
