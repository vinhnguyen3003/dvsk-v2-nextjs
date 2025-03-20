"use client";

import Image from "next/image";
import React from "react";
import { useMediaQuery } from "react-responsive";

import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import { cn } from "@/utils";

const TitleTag = ({ children }: { children: React.ReactNode }) => {
  const [mounted] = useCheckHydrationMismatch();

  const isSmallDesktop = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });

  if (!mounted) return;

  return (
    <div
      className={cn(
        "relative z-10 inline-flex items-center justify-center",
        isSmallDesktop
          ? "m-16 h-[72px] w-[850px] text-3xl"
          : "mt-10 h-[36px] w-full max-w-[360px] text-base",
      )}
    >
      <div className="bg-gradient-to-b from-[#FBE190] to-[#FFFBEF] bg-clip-text font-bold text-transparent">
        {children}
      </div>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/${isSmallDesktop ? "big-title-tag.png" : "small-title-tag.png"}`}
        alt="btn"
        width={800}
        height={72}
        className="absolute inset-0 z-[-1] h-full w-full object-cover object-center"
      />
    </div>
  );
};

export default TitleTag;
