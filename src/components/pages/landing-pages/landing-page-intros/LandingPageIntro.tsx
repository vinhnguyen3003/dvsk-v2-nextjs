import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import CharacterIntro from "./CharacterIntro";
import IntroVideo from "./IntroVideo";

const LandingPageIntro = () => {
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
    <div className="bg-whiteBase">
      <div className="container flex items-center justify-between px-4 pb-52 pt-12 md:px-6 md:pb-64">
        <div className="flex flex-col items-start gap-2 overflow-hidden text-base font-semibold text-whiteBase sm:text-3xl">
          {contentList.map((content) => (
            <div
              className="relative inline-block -translate-x-[6px] px-6 py-2 sm:py-3"
              key={content.id}
            >
              <p className="relative z-[2]">{content.value}</p>
              <div className="absolute inset-0 z-[1] -skew-x-[10deg] bg-[#000500]" />
            </div>
          ))}
        </div>
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/3d-nature-ball.png`}
          alt="3d-ball"
          width={500}
          height={500}
          className="hidden h-auto w-[500px] lg:block"
        />
      </div>
      <CharacterIntro />
      <IntroVideo />
    </div>
  );
};

export default LandingPageIntro;
