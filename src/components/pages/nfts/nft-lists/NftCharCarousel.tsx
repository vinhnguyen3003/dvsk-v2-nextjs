import Image from "next/image";
import { useRef } from "react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/Carousel";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import NftCharItem from "./NftCharItem";

const NftCharCarousel = () => {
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

  const listNft = [
    { nftChar: <NftCharItem level={3} name="ngô thành" /> },
    { nftChar: <NftCharItem level={4} name="lưu quang" /> },
    { nftChar: <NftCharItem level={5} name="ngô lực" /> },
    { nftChar: <NftCharItem level={4} name="lưu quang" /> },
    { nftChar: <NftCharItem level={3} name="ngô thành" /> },
    { nftChar: <NftCharItem level={5} name="ngô lực" /> },
    { nftChar: <NftCharItem level={3} name="ngô thành" /> },
    { nftChar: <NftCharItem level={3} name="ngô thành" /> },
  ];

  return (
    <div className="relative w-full">
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="container px-8 md:px-16 xl:px-32"
      >
        <CarouselContent>
          {listNft.map((item, index) => {
            return (
              <CarouselItem key={index} className="lg:basis-1/3">
                {item.nftChar}
              </CarouselItem>
            );
          })}
        </CarouselContent>
        <CarouselPrevious className="hidden" ref={prevButtonRef} />
        <CarouselNext className="hidden" ref={nextButtonRef} />
      </Carousel>
      <div
        onClick={handleTriggerPrevButton}
        className="absolute left-0 top-1/2 z-50 -translate-y-1/2 cursor-pointer"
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
        className="absolute right-0 top-1/2 z-50 -translate-y-1/2 cursor-pointer"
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
  );
};

export default NftCharCarousel;
