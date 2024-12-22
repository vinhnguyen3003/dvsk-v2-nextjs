import React from "react";
import Image from "next/image";
import Link from "next/link";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { cn } from "@/utils";

const MainLogo = ({ className }: { className?: string }) => {
  const themeLogo = `${GET_STATIC_IMAGE_URL}/assets/images/logo.png`;

  return (
    <Link href="/" className="h-full inline-block relative flex-shrink-0">
      <div className="w-1/2 h-1/2 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 absolute inset-0 z-10 blur-3xl bg-[#FFF41F]" />
      <Image
        src={themeLogo}
        alt="logo"
        width={100}
        height={24}
        className={cn("h-full w-auto z-20 relative ", className)}
      />
    </Link>
  );
};

export default MainLogo;
