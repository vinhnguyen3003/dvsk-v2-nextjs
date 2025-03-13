"use client";

import React, { useEffect } from "react";
import Image from "next/image";
import { useAccount } from "wagmi";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { cn } from "@/utils";
import { toast } from "@/hooks/useToast";
import { useMediaQuery } from "react-responsive";
import ConnectWalletBtn from "../features/ConnectWalletBtn";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const GiftboxList = ({ isUsingForMobile }: { isUsingForMobile?: boolean }) => {
  const [mounted] = useCheckHydrationMismatch();
  const isTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });
  const { setWalletConnectProps, setGiftboxProps } = useBoundActions();
  const { address } = useAccount();
  const giftboxData = useAppSelector((state) => state.giftbox.giftboxData);
  const selectedGiftbox = useAppSelector(
    (state) => state.giftbox.selectedGiftbox,
  );
  const giftboxList = useAppSelector((state) => state.giftbox.giftboxList);
  const lockedGiftbox = useAppSelector((state) => state.giftbox.lockedGiftbox);

  const renderGiftboxImage = (value: number) => {
    if (!address) {
      return "blocking-gift.svg";
    }
    if (lockedGiftbox?.id === value || selectedGiftbox === value) {
      return "selected-gift.svg";
    }
    if (giftboxData?.giftboxStatuses.available.includes(value)) {
      return "unsold-gift.svg";
    }
    if (giftboxData?.giftboxStatuses.completed.includes(value)) {
      return "sold-gift.svg";
    }
    if (giftboxData?.giftboxStatuses.locked.includes(value)) {
      return "blocking-gift.svg";
    }
    return "blocking-gift.svg";
  };

  const checkDisableGiftbox = (value: number) => {
    return (
      !address ||
      (giftboxData?.giftboxStatuses.locked.includes(value) &&
        lockedGiftbox?.id !== value) ||
      giftboxData?.giftboxStatuses.completed.includes(value)
    );
  };

  const handleSelectGiftbox = (value: number) => {
    if (!address) {
      setWalletConnectProps({ isOpenModalConnectWallet: true });
      return;
    }

    if (!giftboxData?.giftboxStatuses.available.includes(value)) return;

    if (lockedGiftbox) {
      toast({
        description: "Vui lòng xử lí hộp quà đang khóa",
        status: "info",
      });
      return;
    }

    setGiftboxProps({
      selectedGiftbox: value,
    });
  };

  useEffect(() => {
    if (giftboxData?.giftboxStatuses) {
      const { available, completed, locked } = giftboxData.giftboxStatuses;
      const newGiftboxList = [...available, ...completed, ...locked].sort(
        (x, y) => x - y,
      );
      setGiftboxProps({ giftboxList: newGiftboxList });
    }
    if (giftboxData?.userGiftbox?.locked) {
      setGiftboxProps({
        lockedGiftbox: giftboxData.userGiftbox.locked,
        selectedGiftbox: giftboxData.userGiftbox.locked?.id,
      });
    } else {
      setGiftboxProps({
        lockedGiftbox: undefined,
      });
    }
  }, [giftboxData]);

  if (
    (isUsingForMobile && isTablet) ||
    (!isUsingForMobile && !isTablet) ||
    !mounted
  )
    return null;

  return (
    <div className="relative flex flex-1 flex-col items-center gap-5 border-[1px] border-solid border-[#CC9933] bg-gradient-to-b from-[#FFFFC2B2] to-[#F4F4ED] p-6 shadow md:gap-9 md:p-8">
      <span className="z-[4] bg-gradient-to-r from-[#D4B658] to-[#CB9A00] bg-clip-text text-center text-xl font-bold leading-snug text-transparent md:text-3xl md:leading-normal">
        Lựa chọn hộp quà mong muốn
      </span>
      {address ? (
        <div className="z-[4] grid h-full max-h-[348px] w-full select-none grid-cols-5 gap-y-8 overflow-y-auto md:grid-cols-10 lg:max-h-none">
          {giftboxList.map((value) => (
            <div
              key={value}
              className={cn(
                "mx-auto h-6 w-6 md:h-8 md:w-8",
                checkDisableGiftbox(value)
                  ? "cursor-default"
                  : "cursor-pointer",
              )}
              onClick={() => handleSelectGiftbox(value)}
            >
              <Image
                key={value}
                src={`${GET_STATIC_IMAGE_URL}/assets/icons/${renderGiftboxImage(value)}`}
                alt="gift"
                width={30}
                height={30}
                className="h-full w-full flex-shrink-0"
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="relative z-10">
          <ConnectWalletBtn />
        </div>
      )}
      <div className="absolute inset-2 z-[2] border-[2px] border-solid border-[#CC9933] md:inset-4" />
      <div className="absolute left-[-1px] top-[-1px] z-[1] h-6 w-6 border-[2px] border-solid border-[#CC9933] md:h-8 md:w-8" />
      <div className="absolute right-[-1px] top-[-1px] z-[1] h-6 w-6 border-[2px] border-solid border-[#CC9933] md:h-8 md:w-8" />
      <div className="absolute bottom-[-1px] left-[-1px] z-[1] h-6 w-6 border-[2px] border-solid border-[#CC9933] md:h-8 md:w-8" />
      <div className="absolute bottom-[-1px] right-[-1px] z-[1] h-6 w-6 border-[2px] border-solid border-[#CC9933] md:h-8 md:w-8" />
    </div>
  );
};

export default GiftboxList;
