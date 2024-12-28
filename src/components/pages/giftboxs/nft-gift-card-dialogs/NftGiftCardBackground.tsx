import React from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const NftGiftCardBackground = () => {
  const [mounted] = useCheckHydrationMismatch();

  const isBigScreen = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.BIG_SCREEN}px)`,
  });

  if (!mounted) return;

  return (
    <Image
      src={`${GET_STATIC_IMAGE_URL}/assets/images/giftbox/five-star-gift-${isBigScreen ? "desktop" : "mobile"}-bg.png`}
      alt="background"
      width={400}
      height={400}
      className="h-auto w-full object-fill object-center"
    />
  );
};

export default NftGiftCardBackground;
