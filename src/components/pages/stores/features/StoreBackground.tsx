"use client";

import React from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const StoreBackground = () => {
  const [mounted] = useCheckHydrationMismatch();
  const isMinTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  if (!mounted) return;

  return (
    <>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/game-market/store-${isMinTablet ? "desktop" : "mobile"}-bg.png`}
        alt="background"
        width={1900}
        height={1000}
        className="absolute inset-0 z-[-2] h-full w-full object-cover object-top"
      />
      <div className="absolute inset-0 z-[-2] h-full w-full bg-gradient-to-b from-[#FEFEFB4D] to-[#F4F4ED]" />
    </>
  );
};

export default StoreBackground;
