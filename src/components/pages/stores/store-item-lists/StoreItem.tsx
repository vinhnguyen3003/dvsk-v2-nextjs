import React, { useState } from "react";
import Image from "next/image";
import { useReCaptcha } from "next-recaptcha-v3";
import { useAccount } from "wagmi";
import { GET_STATIC_IMAGE_URL, isProduction } from "@/constants/commons";
import { cn, generateUUID } from "@/utils";
import {
  AcceptCurrency,
  IStoreCardItem,
  PackageName,
  PackageType,
} from "@/types/store";
import { Button } from "@/components/ui/Button";
import { buyChest, buyPackage, claimTraderCard } from "@/apis/store.api";
import { toast } from "@/hooks/useToast";
import {
  ERROR_CODE,
  ERROR_MESSAGE,
  WEB3_ERROR_PATTERN,
} from "@/constants/message";
import { signMessage } from "@wagmi/core";
import { config } from "@/wagmi/config";
import {
  genBuyChestSign,
  genBuyPackageSign,
  genClaimTraderCardSign,
} from "@/utils/signature";
import { useBoundActions } from "@/hooks/useBoundActions";

const StoreItem = ({
  isChestCard = false,
  isTraderCard = false,
  label,
  name,
  price,
  description,
  currentRuby = 0,
  image,
  imageBg,
  imageGradientClassName,
}: IStoreCardItem) => {
  const { address } = useAccount();
  const { executeRecaptcha } = useReCaptcha();
  const { setWalletConnectProps, setProfileProps } = useBoundActions();
  const [loading, setLoading] = useState(false);

  const handleBuyPackage = async () => {
    setLoading(true);
    try {
      const signature = await signMessage(config, {
        account: address,
        message: genBuyPackageSign({
          packageName: name as string,
          userAddress: address as string,
        }),
      });

      const token = await executeRecaptcha("buy_package");

      const data = await buyPackage({
        captchaToken: token,
        walletAddress: address as string,
        signature,
        packageName: name as PackageName,
        type: PackageType.Card,
        currency: AcceptCurrency.Ruby,
      });
      if (data?.success) {
        toast({
          description: "Mua thẻ vật phẩm thành công",
          status: "success",
        });
        setProfileProps({
          triggerFetchUserBalance: generateUUID(),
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

  const handleClaimTraderCard = async () => {
    setLoading(true);
    try {
      const signature = await signMessage(config, {
        account: address,
        message: genClaimTraderCardSign({
          userAddress: address as string,
        }),
      });

      const token = await executeRecaptcha("claim_trader_card");

      const data = await claimTraderCard({
        captchaToken: token,
        signature,
        userAddress: address || "",
      });
      if (data?.success) {
        toast({
          description: "Nhận thẻ thương nhân thành công",
          status: "success",
        });
        setProfileProps({
          triggerFetchUserBalance: generateUUID(),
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

  const handleClickButton = () => {
    if (!address) {
      setWalletConnectProps({ isOpenModalConnectWallet: true });
      return;
    }

    if (isChestCard) {
      handleBuyChest();
    } else if (name === PackageName.MilitaryCard) {
      handleBuyPackage();
    } else if (isTraderCard) {
      handleClaimTraderCard();
    }
  };

  return (
    <div className="relative flex h-[340px] w-full flex-col rounded-lg bg-white p-4 shadow-xl sm:h-[400px] sm:w-[300px] md:h-[500px] md:w-full lg:w-[320px] 2xl:h-[608px] 2xl:w-[368px]">
      <figure className="relative flex h-full w-full items-center justify-center overflow-hidden rounded p-5">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/game-market/${imageBg}`}
          alt="card"
          fill
          className="z[1] absolute inset-0 object-cover"
        />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/game-market/${image}`}
          alt="card"
          fill
          className="z-[3] m-auto h-auto !w-[120px] object-contain md:!w-[300px]"
        />
        <div
          className={cn(
            "absolute inset-0 z-[2] bg-gradient-to-b",
            imageGradientClassName,
          )}
        />
      </figure>
      <div className="relative z-[1] flex flex-col gap-2 pt-2 sm:!gap-3 sm:!pt-4">
        <div className="text-sm font-bold capitalize text-[#000500] lg:!text-xl">
          {label}
        </div>
        <div className="no-scrollbar line-clamp-2 h-11 overflow-y-auto text-xs text-[#000500] sm:!line-clamp-none lg:!h-16 lg:!text-sm">
          <span>{description}</span>
        </div>
        <div className="flex flex-col items-start justify-between gap-1 md:flex-row md:items-center">
          <div className="flex items-center justify-center gap-0.5 text-base font-bold text-[#6B0E01] lg:!gap-1 lg:!text-lg">
            {isTraderCard ? (
              <div>
                {currentRuby}/{price}
              </div>
            ) : (
              <div>{price}</div>
            )}
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
              alt="ruby"
              width={16}
              height={16}
              className="mb-1 h-4 w-4 object-contain sm:!h-5 sm:!w-5"
            />
          </div>

          <Button
            loading={loading}
            onClick={handleClickButton}
            disabled={loading}
            className="relative h-10 w-full rounded-lg border border-solid border-[#E5BA54] bg-[#6B0E01] px-6 font-bold text-whiteBase shadow-[0_0_10px_0_#FDCB5A66] hover:opacity-80 md:h-[48px] md:w-fit lg:px-12"
          >
            <div className="absolute h-full w-full overflow-hidden shadow-[0_0_10px_0_#FDCB5A]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/bg-button-receive-ruby.png`}
                alt="button-bg"
                fill
                className="object-cover"
              />
            </div>
            {isTraderCard ? "Nhận" : "Mua"}
          </Button>
        </div>
      </div>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/flower-pattern-card-bg.png`}
        alt="flower-pattern"
        width={380}
        height={160}
        className="absolute bottom-0 left-0 z-0 h-auto w-full object-contain object-bottom"
      />
    </div>
  );
};

export default StoreItem;
