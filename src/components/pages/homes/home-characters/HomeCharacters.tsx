"use client";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { useRef } from "react";

import TitleTag from "@/components/commons/TitleTag";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/Carousel";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomeCharacterContent from "./home-character-contents/HomeCharacterContent";
import { CURRENT_CHARACTER_LIST } from "@/constants/character";

const HomeCharacters = () => {
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  const prevButtonRef = useRef<HTMLButtonElement>(null);

  const handleTriggerNextButton = () => {
    if (nextButtonRef.current) {
      nextButtonRef.current.click();
    }
  };

  const handleTriggerPrevButton = () => {
    if (prevButtonRef.current) {
      prevButtonRef.current.click();
    }
  };

  return (
    <div className="relative flex h-full items-center justify-center bg-whiteBase pb-0 pt-14 md:py-40">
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
      <div className="relative flex h-full w-full flex-col gap-6 lg:max-h-[1080px] lg:gap-4">
        <div className="w-full text-center">
          <TitleTag>
            <p>Nhân vật</p>
          </TitleTag>
        </div>

        <Carousel
          plugins={[
            Autoplay({
              delay: 4000,
            }),
          ]}
          opts={{
            align: "start",
            loop: true,
          }}
        >
          <CarouselContent>
            {CURRENT_CHARACTER_LIST.map((character) => {
              return (
                <CarouselItem key={character.id}>
                  <HomeCharacterContent character={character} />
                </CarouselItem>
              );
            })}
          </CarouselContent>
          <CarouselPrevious className="hidden" ref={prevButtonRef} />
          <CarouselNext className="hidden" ref={nextButtonRef} />
        </Carousel>

        <div
          onClick={handleTriggerPrevButton}
          className="absolute left-0 top-1/2 z-10 translate-y-[-50%] cursor-pointer"
        >
          <Image
            alt="action-carousel"
            src={`${GET_STATIC_IMAGE_URL}/assets/images/home/home-carousel-left-arrow.png`}
            width={74}
            height={147}
            className="h-[76px] w-[38px] md:h-[147px] md:w-[74px]"
          />
        </div>

        <div
          onClick={handleTriggerNextButton}
          className="absolute right-0 top-1/2 z-10 translate-y-[-50%] cursor-pointer"
        >
          <Image
            alt="action-carousel"
            src={`${GET_STATIC_IMAGE_URL}/assets/images/home/home-carousel-right-arrow.png`}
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
