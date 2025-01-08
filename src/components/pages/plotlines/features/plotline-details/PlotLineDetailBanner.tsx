"use client";

import Image from "next/image";
import { useParams } from "next/navigation";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { PLOT_LINE_LIST } from "@/constants/plotline";

const PlotLineDetailBanner = () => {
  const params = useParams();

  const plotLineItem = PLOT_LINE_LIST.find((item) => item.id === params.id);
  if (!plotLineItem) return null;
  const { logoDetail, name, backgroundDetail } = plotLineItem;

  return (
    <div className="relative flex h-[50vh] w-full flex-col items-center justify-between border-[1px_solid_#566668] lg:h-screen">
      <div className="relative z-10 mt-auto h-[128px] w-[128px] lg:h-[350px] lg:w-[350px]">
        <Image src={logoDetail} alt="plotline-item" fill objectFit="contain" />
      </div>
      <div className="absolute z-0 h-full w-full">
        <Image
          src={backgroundDetail}
          alt="plotline-item-background"
          layout="fill"
          objectFit="cover"
          quality={100}
        />
        <div className="absolute inset-full z-20 h-full w-full -translate-x-full -translate-y-full bg-gradient-to-t from-black via-transparent to-transparent" />
      </div>
      <div className="relative mb-8 mt-auto flex flex-col items-center justify-center gap-2 lg:mb-28">
        <p className="text-center font-utmSpring text-2xl capitalize leading-8 text-[#EDCC7F] md:text-5xl md:leading-[48px] lg:text-[80px] lg:leading-[80px]">
          {name} Thành
        </p>
        <div className="h-6 w-28 md:h-14 md:w-40 lg:h-14 lg:w-64">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/stories/story-title-divider.png`}
            alt="divider"
            width={256}
            height={56}
            quality={100}
          />
        </div>
      </div>
    </div>
  );
};

export default PlotLineDetailBanner;
