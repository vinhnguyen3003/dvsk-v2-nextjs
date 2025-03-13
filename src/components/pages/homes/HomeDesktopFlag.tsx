"use client";
import Image from "next/image";
import { useState } from "react";
import { useMediaQuery } from "react-responsive";

import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import HomeDesktopFlagStepItem from "./HomeDesktopFlagStepItem";
import { cn } from "@/utils";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const HomeDesktopFlag = () => {
  const [toggleFlag, setToggleFlag] = useState(false);
  const [mounted] = useCheckHydrationMismatch();
  const isLargeDesktop = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.LARGE_SCREEN}px)`,
  });

  const listData = [
    { content: "Nhân Vật", title: "Tìm hiểu" },
    { content: "Lối chơi", title: "Tìm hiểu" },
    { content: "Cốt Truyện", title: "Tìm hiểu" },
    { content: "5 sao", title: "Săn tướng" },
  ];

  const handleToggleFlag = () => {
    setToggleFlag(!toggleFlag);
  };

  if (!mounted) return null;

  return (
    <>
      <div
        className={cn(
          "fixed right-0 top-1/2 z-[999] hidden translate-y-[-50%] text-white transition-transform duration-500 lg:block min-[1920px]:right-[calc((100vw-1920px)/2)]",
          toggleFlag ? "translate-x-[190px]" : "translate-x-[0px]",
        )}
      >
        <div className="flex flex-col items-center justify-center">
          <Image
            alt="flagpole"
            src={`${GET_STATIC_IMAGE_URL}/assets/images/home/flagpole.png`}
            width={240}
            height={28}
          />

          <div className="relative">
            <Image
              alt="flaga"
              src={`${GET_STATIC_IMAGE_URL}/assets/images/home/flaga.png`}
              width={172}
              height={433}
            />

            <div className="absolute left-1/2 top-[12px] w-full max-w-[124px] -translate-x-1/2">
              <div className="relative mb-2 flex items-center justify-center">
                <Image
                  alt="buy-gift"
                  src={`${GET_STATIC_IMAGE_URL}/assets/images/home/buy-gift.png`}
                  width={124}
                  height={84}
                />
                <p className="absolute mx-[10px] bg-gradient-to-b from-[#0D49AA] to-[#030F22] bg-clip-text text-center text-xl font-bold text-transparent">
                  Mua hộp quà
                </p>
              </div>

              {listData.map((item, index) => {
                return <HomeDesktopFlagStepItem key={index} item={item} />;
              })}
            </div>
          </div>
        </div>

        <div
          onClick={handleToggleFlag}
          className="absolute left-[8px] top-1/2 translate-y-[-50%] cursor-pointer text-3xl"
        >
          <Image
            alt="open-desktop-flag"
            src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${toggleFlag ? "open" : "close"}-desktop-flag.png`}
            width={26}
            height={70}
          />
        </div>
      </div>
      {isLargeDesktop && (
        <div className="absolute right-[-250px] top-[-10px] z-[9999] h-full w-[250px] bg-black"></div>
      )}
    </>
  );
};

export default HomeDesktopFlag;
