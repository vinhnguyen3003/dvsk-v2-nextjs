"use client";

import Image from "next/image";
import React from "react";
import { useMediaQuery } from "react-responsive";

import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import { cn } from "@/utils";

const SmallTitleTextBox = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  const [mounted] = useCheckHydrationMismatch();

  const isSmallDesktop = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });

  if (!mounted) return null;

  return (
    <div
      className={cn(
        "relative z-10 inline-flex items-center justify-center",
        isSmallDesktop
          ? "h-[72px] w-[850px] text-3xl"
          : "h-[36px] w-full max-w-[360px] text-base",
        className,
      )}
    >
      {children}
      <div className="absolute h-9 w-[224px] sm:h-12 sm:w-[320px] md:h-14 md:w-[350px] lg:h-[72px] lg:w-[500px] xl:w-[550px]">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/daily-blessing-text-box.png`}
          alt="text-box"
          fill
          className="object-cover object-center"
        />
      </div>
    </div>
  );
};

export default SmallTitleTextBox;
