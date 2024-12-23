"use client";

import React from "react";
import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import { cn } from "@/utils";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const TitleTag = ({ children }: { children: React.ReactNode }) => {
  const [mounted] = useCheckHydrationMismatch();

  const isTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  if (!mounted) return;

  return (
    <div
      className={cn(
        "inline-flex items-center relative justify-center bg-gradient-to-b from-[#FBE190] to-[#FFFBEF] text-transparent bg-clip-text font-bold",
        isTablet
          ? "w-[850px] h-[72px] text-4xl"
          : "text-base w-[360px] h-[36px]",
      )}
    >
      {children}
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/${isTablet ? "big-title-tag.svg" : "small-title-tag.png"}`}
        alt="btn"
        width={800}
        height={72}
        className="absolute inset-0 z-[-1] w-full h-full object-center object-cover"
      />
    </div>
  );
};

export default TitleTag;
