import React, { useMemo } from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import { useAppSelector } from "@/hooks/store";
import { CURRENT_CHARACTER_LIST } from "@/constants/character";
import { cn } from "@/utils";

const NftGiftCardBackground = () => {
  const [mounted] = useCheckHydrationMismatch();
  const nftDialogData = useAppSelector((state) => state.giftbox.nftDialogData);
  const nftData = CURRENT_CHARACTER_LIST.find(
    (character) => Number(character.id) === nftDialogData?.giftboxData.tokenId,
  );

  const isBigScreen = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.BIG_SCREEN}px)`,
  });

  const blurOverlayClassName = useMemo(() => {
    switch (nftData?.level) {
      case 5:
        return "from-[#93000000] to-[#6B0E01]";
      case 4:
        return "from-[#17003300] to-[#451F55]";
      case 3:
        return "from-[#17003300] to-[#0F2649]";
      default:
        return "";
    }
  }, [nftData?.level]);

  if (!mounted) return;

  return (
    <>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/${nftData?.level}-star-gift-${isBigScreen ? "desktop" : "mobile"}-bg.png`}
        alt="background"
        width={400}
        height={400}
        className="h-auto w-full object-fill object-center"
      />
      <div
        className={cn(
          "absolute bottom-0 left-0 z-[6] h-1/2 w-full bg-gradient-to-b",
          blurOverlayClassName,
        )}
      />
    </>
  );
};

export default NftGiftCardBackground;
