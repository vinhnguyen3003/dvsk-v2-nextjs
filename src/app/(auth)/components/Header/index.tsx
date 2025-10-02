"use client";

import { useRouter } from "next/navigation";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { cn } from "@/utils";
import { MousePointer2 } from "lucide-react";
import Image from "next/image";

export const HeaderAuth = () => {
  const router = useRouter();
  const themeLogo = `${GET_STATIC_IMAGE_URL}/assets/images/logo.png`;

  return (
    <div className={cn("mb-10 w-full", "sm:mb-6")}>
      <div className="relative flex items-center">
        <div className="flex flex-1 items-center">
          <div
            className={cn(
              "hidden items-center gap-2",
              "cursor-pointer lg:flex",
            )}
          >
            <Image
              src={themeLogo}
              alt="Logo"
              width={10}
              height={10}
              className="h-10 w-10 object-cover"
            />
          </div>

          <div className="flex lg:hidden">
            <div
              className={cn(
                "flex items-center gap-2 text-sm font-medium text-white",
                "cursor-pointer",
              )}
              onClick={() => router.push("/home")}
            >
              <MousePointer2 className="h-7 w-7 rotate-[-45deg] fill-[#D5C17E] text-[#D5C17E] lg:h-9" />
              <span className="text-base font-semibold text-black">
                Trở lại
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
