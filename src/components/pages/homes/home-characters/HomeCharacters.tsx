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
            <CarouselItem>
              <HomeCharacterContent />
            </CarouselItem>
            <CarouselItem>
              <HomeCharacterContent />
            </CarouselItem>
            <CarouselItem>
              <HomeCharacterContent />
            </CarouselItem>
            <CarouselItem>
              <HomeCharacterContent />
            </CarouselItem>
            <CarouselItem>
              <HomeCharacterContent />
            </CarouselItem>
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
