import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { cn } from "@/utils";

const MainLogo = ({ className }: { className?: string }) => {
  const themeLogo = `${GET_STATIC_IMAGE_URL}/assets/images/logo.png`;

  return (
    <Link href="/" className="relative inline-block h-full flex-shrink-0">
      <div className="absolute inset-0 left-1/2 top-1/2 z-10 h-1/2 w-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#FFF41F] blur-3xl" />
      <Image
        src={themeLogo}
        alt="logo"
        width={100}
        height={24}
        priority
        className={cn("relative z-20 h-full w-auto", className)}
      />
    </Link>
  );
};

export default MainLogo;
