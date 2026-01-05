"use client";

import React from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const ProfileMainBackground = () => {
  const [mounted] = useCheckHydrationMismatch();

  const isMinTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  if (!mounted) return;

  return (
    <>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/character-${isMinTablet ? "desktop" : "mobile"}-bg.png`}
        alt="btn"
        width={800}
        height={72}
        className="absolute inset-0 z-[-2] h-full w-full object-cover object-top lg:object-none"
      />
      <div className="absolute inset-0 z-[-2] h-full w-full bg-gradient-to-t from-[#FEFEFB4D] to-whiteBase sm:bg-gradient-to-b" />
    </>
  );
};

export default ProfileMainBackground;
