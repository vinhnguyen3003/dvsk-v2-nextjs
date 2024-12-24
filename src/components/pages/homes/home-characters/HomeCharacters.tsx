import { Star } from "lucide-react";
import Image from "next/image";
import React from "react";

import TitleTag from "@/components/commons/TitleTag";
import { Button } from "@/components/ui/Button";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeCharacters = () => {
  return (
    <div className="relative flex h-full items-center justify-center bg-whiteBase py-20 md:py-40">
      <Image
        alt="banner-character"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner-character.png`}
        width={1608}
        height={654}
        className="absolute h-full w-full"
      />
      <Image
        alt="banner-character"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/banner-character-blur.png`}
        width={1608}
        height={654}
        className="absolute top-0 h-full w-full"
      />
      <div className="relative h-full w-full">
        <div className="mb-8 w-full text-center md:mb-16">
          <TitleTag>
            <p>Nhân vật</p>
          </TitleTag>
        </div>

        <div className="flex flex-col-reverse items-center md:flex-row">
          <div className="flex h-full w-full flex-col items-center justify-between gap-2 md:w-[45%]">
            <p className="font-utmSpring text-4xl text-[#6B0E01] lg:text-8xl">
              Lưu Quang
            </p>
            <div className="flex items-center gap-1">
              <Star className="fill-[#E5BA54] text-[#E5BA54]" />
              <Star className="fill-[#E5BA54] text-[#E5BA54]" />
              <Star className="fill-[#E5BA54] text-[#E5BA54]" />
              <Star className="fill-[#E5BA54] text-[#E5BA54]" />
              <Star className="fill-[#E5BA54] text-[#E5BA54]" />
            </div>

            <Image
              alt="divider"
              src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/character-info-divider-pattern.png`}
              width={480}
              height={70}
            />

            <div className="mt-10 grid w-full max-w-[680px] grid-cols-5 gap-4">
              {new Array(5).fill(null).map((_, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center gap-4 md:flex-col md:items-center md:gap-2"
                >
                  <div className="flex gap-4 md:gap-0">
                    <Image
                      src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/skill-sample.png`}
                      alt="flag"
                      width={100}
                      height={100}
                      className="h-[56px] w-[56px] flex-shrink-0 object-cover object-center md:h-[104px] md:w-[104px]"
                    />
                  </div>
                  <span className="text-center text-base font-bold text-black md:text-2xl md:font-medium md:text-[#6B0E01]">
                    Tản viên chi hồn
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col items-center gap-1 md:mt-10 md:flex-row md:gap-7">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/flag-sample.png`}
                alt="flag"
                width={140}
                height={100}
                className="w-[80px] md:w-[120px]"
              />
              <span className="mb-3 font-utmSpring text-2xl text-[#0D49AA] md:text-4xl">
                Tây Quang Thành
              </span>
            </div>

            <Button className="bg-[#6B0E01] text-whiteBase">
              Xem chi tiết
            </Button>
          </div>

          <div className="relative h-full w-full md:w-[55%]">
            <div className="absolute bottom-0 left-0 z-[3] h-1/2 w-full bg-gradient-to-b from-transparent to-[#F4F4ED] lg:h-1/4" />
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/big-character-sample.png`}
              alt="divider"
              width={1000}
              height={1400}
              className="right-0 h-full"
            />
          </div>
        </div>

        <div className="absolute right-0 top-1/2 z-10 translate-y-[-50%] cursor-pointer">
          <Image
            alt="action-carousel"
            src={`${GET_STATIC_IMAGE_URL}/assets/images/home/home-carousel-right-arrow.png`}
            width={74}
            height={147}
            className="h-[76px] w-[38px] md:h-[147px] md:w-[74px]"
          />
        </div>

        <div className="absolute left-0 top-1/2 z-10 translate-y-[-50%] cursor-pointer">
          <Image
            alt="action-carousel"
            src={`${GET_STATIC_IMAGE_URL}/assets/images/home/home-carousel-left-arrow.png`}
            width={74}
            height={147}
            className="h-[76px] w-[38px] md:h-[147px] md:w-[74px]"
          />
        </div>
      </div>
    </div>
  );
};

export default HomeCharacters;
