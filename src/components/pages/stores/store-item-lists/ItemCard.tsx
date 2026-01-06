import React, { useMemo, useState } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import {
  AcceptCurrency,
  IStoreCardItem,
  PackageName,
  PackageType,
} from "@/types/store";
import StoreItem from "./StoreItem";
import { toast } from "@/hooks/useToast";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { buyPackage } from "@/apis/store.api";
import { generateUUID } from "@/utils";
import { ERROR_CODE, ERROR_MESSAGE } from "@/constants/message";
import { isProduction } from "@/constants/commons";
import StorePurchaseButton from "../features/StorePurchaseButton";
import { formatCommaAndDotForBalance } from "@/utils/format";

const ItemCard = ({
  label,
  name,
  itemName,
  price,
  description,
  image,
  imageBg,
  imageGradientClassName,
}: IStoreCardItem) => {
  const { executeRecaptcha } = useReCaptcha();
  const [loading, setLoading] = useState(false);
  const { setProfileProps, setStoreProps } = useBoundActions();
  const allowBuyMilitaryPackages = useAppSelector(
    (state) => state.store.allowBuyMilitaryPackages,
  );
  const allowMerchantPackages = useAppSelector(
    (state) => state.store.allowMerchantPackages,
  );
  const spentAmount = useAppSelector(
    (state) => state.profile.userData.spentAmount,
  );
  const { rubyAmount } = useAppSelector((state) => state.profile.userData);

  const isTraderCard = false;

  const formattedSpentAmount = useMemo(() => {
    return spentAmount ? formatCommaAndDotForBalance(spentAmount) : "0";
  }, [spentAmount]);

  const handleBuyPackage = async () => {
    if (!price) return;

    if (rubyAmount < price) {
      toast({
        description: "Số dư không đủ",
        status: "error",
      });
      return;
    }

    if (name === PackageName.MilitaryCard && !allowBuyMilitaryPackages) {
      toast({
        description: "Bạn không thể mua thẻ quân hưởng",
        status: "error",
      });
      return;
    }

    setLoading(true);
    try {
      const token = await executeRecaptcha("buy_package");

      const data = await buyPackage({
        captchaToken: token,
        packageName: name as PackageName,
        type: PackageType.Card,
        currency: AcceptCurrency.Ruby,
      });
      if (data?.success) {
        toast({
          description: `${isTraderCard ? "Nhận" : "Mua"} thẻ vật phẩm thành công`,
          status: "success",
        });
        setProfileProps({
          triggerFetchUserBalance: generateUUID(),
        });
        setStoreProps({
          triggerFetchPurchaseAllowInfo: generateUUID(),
        });
        if (!isTraderCard) {
          setProfileProps({
            triggerFetchPurchaseSummary: generateUUID(),
          });
        }
      } else {
        toast({
          status: "error",
          description:
            ERROR_MESSAGE[data.code] || ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        });
      }
    } catch (error) {
      toast({
        description: ERROR_MESSAGE[ERROR_CODE.TRY_AGAIN],
        status: "error",
      });
      if (!isProduction) {
        console.error(error);
      }
    } finally {
      setLoading(false);
    }
  };

  const renderActionButtons = () => {
    return (
      <StorePurchaseButton
        loading={loading}
        onClick={handleBuyPackage}
        disabled={
          loading ||
          (name === PackageName.MilitaryCard && !allowBuyMilitaryPackages) ||
          (name === PackageName.MerchantCard && !allowMerchantPackages)
        }
        label={isTraderCard ? "Nhận" : "Mua"}
      />
    );
  };

  const renderPrice = () => {
    return isTraderCard ? (
      <div>
        {formattedSpentAmount}/{price}
      </div>
    ) : (
      <div>{price}</div>
    );
  };

  return (
    <StoreItem
      label={label}
      itemName={itemName}
      description={description}
      image={image}
      imageBg={imageBg}
      imageGradientClassName={imageGradientClassName}
      renderTools={renderActionButtons()}
      renderPrice={renderPrice()}
    />
  );
};

export default ItemCard;
