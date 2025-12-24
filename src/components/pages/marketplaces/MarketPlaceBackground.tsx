"use client";

import React from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const MarketPlaceBackground = () => {
  const [mounted] = useCheckHydrationMismatch();
  const isMinTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  if (!mounted) return;

  return (
    <Image
      src={`${GET_STATIC_IMAGE_URL}/assets/images/marketplace/marketplace-${isMinTablet ? "desktop" : "mobile"}-bg.png`}
      alt="background"
      width={800}
      height={72}
      className="absolute inset-0 z-[-1] h-full w-full object-cover object-top lg:object-none"
    />
  );
};

export default MarketPlaceBackground;
