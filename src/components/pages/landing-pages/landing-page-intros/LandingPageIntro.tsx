"use client";

import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import CharacterIntro from "./CharacterIntro";
import IntroVideo from "./IntroVideo";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";
import { cn } from "@/utils";

const LandingPageIntro = () => {
  const { isIntersecting, ref } = useIntersectionObserver({
    threshold: 0.5,
  });
  const contentList = [
    {
      id: 1,
      value: "Dấn thân vào hành trình sử thi,",
    },
    {
      id: 2,
      value: "nơi bạn xây dựng pháo đài, lãnh đạo",
    },
    {
      id: 3,
      value: "chiến trận, quản lý tài nguyên và mở",
    },
    {
      id: 4,
      value: "rộng lãnh thổ. Mọi quyết định của",
    },
    {
      id: 5,
      value: "bạn định hình tương lai, tạo nên",
    },
    {
      id: 6,
      value: "đế chế vĩ đại",
    },
  ];
  return (
    <div className="overflow-hidden bg-whiteBase">
      <div className="container flex items-center justify-between px-4 pb-52 pt-12 md:px-6 md:pb-64">
        <div
          ref={ref}
          className="flex flex-col items-start gap-2 overflow-hidden text-base font-semibold text-whiteBase sm:text-3xl"
        >
          {contentList.map((content, index) => (
            <div
              className="relative inline-block -translate-x-[6px] px-6 py-2 sm:py-3"
              key={content.id}
            >
              <p className="relative z-[2]">{content.value}</p>
              <div
                className={cn(
                  "absolute inset-0 z-[1] origin-left -skew-x-[10deg] scale-x-0 bg-[#000500] transition-transform duration-500 ease-in-out",
                  isIntersecting && "scale-x-100",
                )}
                style={{ transitionDelay: `${(index + 1) * 80}ms` }}
              />
            </div>
          ))}
        </div>
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/3d-nature-ball.png`}
          alt="3d-ball"
          width={500}
          height={500}
          className={cn(
            "hidden h-auto w-[500px] translate-x-[150%] rotate-180 transition-transform duration-700 ease-in-out lg:block",
            isIntersecting && "translate-x-0 rotate-0",
          )}
        />
      </div>
      <CharacterIntro />
      <IntroVideo />
    </div>
  );
};

export default LandingPageIntro;
