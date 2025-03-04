"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { cn } from "@/utils";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const SWAP_TIME = 200;

const CharacterIntro = () => {
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0.5,
  });
  const [currImageIndex, setCurrImageIndex] = useState(0);
  const intervalRef = useRef<NodeJS.Timeout>(null);

  const handleSwapImage = () => {
    if (intervalRef.current) return;

    intervalRef.current = setInterval(() => {
      setCurrImageIndex((prev) => (prev + 1) % 4);
    }, SWAP_TIME);
  };

  const handleCancelSwapImage = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  useEffect(() => {
    handleSwapImage();
    return () => handleCancelSwapImage();
  }, []);

  return (
    <div className="relative px-4 pb-24 md:px-6 md:pb-40">
      <div className="container relative z-[2] flex flex-col items-center justify-center">
        <div
          className="relative -mt-16 mb-16 h-[340px] w-[340px] md:-mt-6 md:h-[700px] md:w-[700px]"
          onMouseEnter={handleCancelSwapImage}
          onMouseLeave={handleSwapImage}
        >
          {new Array(4).fill("").map((_, i) => (
            <Image
              key={i}
              src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/char-star-${i + 1}.png`}
              alt="character"
              width={700}
              height={700}
              className={cn(
                "absolute h-full w-full object-contain transition-opacity duration-100",
                i === currImageIndex ? "opacity-100" : "opacity-0",
              )}
            />
          ))}
        </div>
        <TitleTag>ĐẠI VIỆT SỬ KÝ</TitleTag>
        <p
          ref={ref}
          className={cn(
            "mt-8 max-w-[680px] text-center text-base font-semibold leading-snug text-black opacity-0 transition-opacity duration-700 md:text-3xl",
            isIntersecting && "opacity-100",
          )}
        >
          Hãy bước chân vào thế giới của một trò chơi nơi bạn trở thành nhà lãnh
          đạo kiệt xuất. Xây dựng và phát triển đế chế của mình, chinh phục lãnh
          thổ mới và tham gia vào các cuộc chiến bang phái đầy kịch tính để đạt
          được vinh quang cao nhất.
        </p>
      </div>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/pattern-roll.png`}
        alt="roll"
        width={2000}
        height={120}
        className="absolute left-0 top-0 h-[120px] w-auto max-w-none -translate-x-40 rotate-[8deg] md:h-auto md:w-[150vw] md:-translate-x-40 xl:w-[110vw]"
      />
    </div>
  );
};

export default CharacterIntro;
