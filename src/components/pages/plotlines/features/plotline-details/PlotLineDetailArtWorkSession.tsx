"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";

import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const PlotLineDetailArtWorkSession = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const autoplay = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false }), // Customize autoplay behavior
  );
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true }, [
    autoplay.current,
  ]);
  const scrollTo = (index: number) => emblaApi && emblaApi.scrollTo(index);

  useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => setSelectedIndex(emblaApi.selectedScrollSnap());
    emblaApi.on("select", onSelect);
    onSelect(); // Initialize on first render
  }, [emblaApi]);

  return (
    <div className="my-28 flex w-full flex-col items-center justify-center gap-8 lg:gap-16">
      <TitleTag>
        <span className="uppercase">Hình ảnh</span>
      </TitleTag>
      <div className="relative hidden h-full w-full flex-wrap items-center justify-center gap-6 md:flex">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index}>
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/stories/artwork-${index + 1}.png`}
              alt="character"
              width={350}
              height={350}
              className="h-full w-full"
            />
          </div>
        ))}
      </div>

      {/* Embla Carousel */}
      <div className="relative md:hidden">
        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container flex w-screen">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                className="embla__slide flex min-w-full items-center justify-center bg-transparent text-xl font-bold"
                key={index}
              >
                <Image
                  src={`${GET_STATIC_IMAGE_URL}/assets/images/stories/artwork-${index + 1}.png`}
                  alt="character"
                  width={350}
                  height={350}
                  className="h-full w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>
        <div className="absolute -bottom-10 left-1/2 flex -translate-x-1/2 gap-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <button
              key={index}
              onClick={() => scrollTo(index)}
              className={`h-2 w-2 rounded-full ${
                index === selectedIndex ? "bg-[#d39400]" : "bg-whiteBase"
              } transition-colors`}
            ></button>
          ))}
        </div>
      </div>
      <p className="mt-6 text-base font-bold text-whiteBase md:-mt-6 md:text-xl">
        *Hình ảnh được tạo ra với sự hỗ trợ của AI
      </p>
    </div>
  );
};

export default PlotLineDetailArtWorkSession;
