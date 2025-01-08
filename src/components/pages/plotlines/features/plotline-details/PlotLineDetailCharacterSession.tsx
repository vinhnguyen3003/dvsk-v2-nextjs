"use client";

import Autoplay from "embla-carousel-autoplay";
import useEmblaCarousel from "embla-carousel-react";
import { useParams } from "next/navigation";
import { useRef } from "react";

import TitleTag from "@/components/commons/TitleTag";
import { PLOT_LINE_LIST } from "@/constants/plotline";
import PlotLineDetailCharacterCard from "./PlotLineDetailCharacterCard";

const PlotLineDetailCharacterSession = () => {
  const params = useParams();
  const autoplay = useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false }), // Customize autoplay behavior
  );
  const [emblaRef] = useEmblaCarousel({ loop: true }, [autoplay.current]);

  const plotLineItem = PLOT_LINE_LIST.find((item) => item.id === params.id);

  if (!plotLineItem) return null;
  const { name } = plotLineItem;

  const listCharacter = [
    { level: 4, name: "Lý An Tư" },
    { level: 4, name: "Lê Hoa" },
    { level: 5, name: "Lưu Quang" },
    { level: 3, name: "Ngô Thành" },
    { level: 3, name: "Lý Thanh" },
    { level: 5, name: "Ngô Hiển Minh" },
    { level: 3, name: "Lê Hoàng Sĩ" },
  ];
  const doubleListCharacter = listCharacter.concat(listCharacter);

  return (
    <div className="my-28 flex w-full flex-col items-center justify-center gap-8 lg:gap-16">
      <TitleTag>
        <span className="uppercase">{name} Tướng</span>
      </TitleTag>
      <div className="hidden h-full w-full flex-wrap items-center justify-center gap-5 md:flex">
        {listCharacter.map(({ level, name }, index) => (
          <PlotLineDetailCharacterCard key={index} level={level} name={name} />
        ))}
      </div>
      {/* Embla Carousel */}
      <div className="embla overflow-hidden md:hidden" ref={emblaRef}>
        <div className="embla__container flex w-screen">
          {doubleListCharacter.map(({ level, name }, index) => (
            <div
              className="embla__slide flex min-w-[260px] items-center justify-center bg-transparent text-xl font-bold"
              key={index}
            >
              <PlotLineDetailCharacterCard
                level={level}
                name={name}
                className="mx-2 h-[440px] w-[260px]"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PlotLineDetailCharacterSession;
