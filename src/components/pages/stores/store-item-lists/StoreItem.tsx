"use client";

import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { IStoreCardItem } from "@/types/store";
import { cn } from "@/utils";

const StoreItem = ({
  label,
  description,
  image,
  imageBg,
  imageGradientClassName,
  renderTools,
  renderPrice,
  currencyDisplay,
}: IStoreCardItem) => {
  return (
    <div className="relative mx-auto flex h-[340px] w-full flex-col rounded-lg bg-white p-4 shadow-xl sm:h-[400px] sm:w-[300px] md:h-[500px] md:w-full lg:w-[320px] 2xl:h-[608px] 2xl:w-[368px]">
      <figure className="relative flex h-full w-full items-center justify-center overflow-hidden rounded p-5">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/game-market/${imageBg}`}
          alt="card"
          fill
          className="z[1] absolute inset-0 object-cover"
        />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/game-market/${image}`}
          alt="card"
          fill
          className="z-[3] m-auto h-auto !w-[120px] object-contain md:!w-[300px]"
        />
        <div
          className={cn(
            "absolute inset-0 z-[2] bg-gradient-to-b",
            imageGradientClassName,
          )}
        />
      </figure>
      <div className="relative z-[1] flex flex-col gap-2 pt-2 sm:!gap-3 sm:!pt-4">
        <div className="text-sm font-bold capitalize text-[#000500] lg:!text-xl">
          {label}
        </div>
        <div className="no-scrollbar line-clamp-2 h-11 overflow-y-auto text-xs text-[#000500] sm:!line-clamp-none lg:!h-16 lg:!text-sm">
          <span>{description}</span>
        </div>
        <div className="flex flex-col items-start justify-between gap-1 md:flex-row md:items-center">
          <div className="flex items-center justify-center gap-0.5 text-base font-bold text-[#6B0E01] lg:!gap-1 lg:!text-lg">
            {renderPrice}

            {currencyDisplay ? (
              currencyDisplay
            ) : (
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
                alt="ruby"
                width={16}
                height={16}
                className="mb-1 h-4 w-4 object-contain sm:!h-5 sm:!w-5"
              />
            )}
          </div>

          {renderTools}
        </div>
      </div>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/flower-pattern-card-bg.png`}
        alt="flower-pattern"
        width={380}
        height={160}
        className="absolute bottom-0 left-0 z-0 h-auto w-full object-contain object-bottom"
      />
    </div>
  );
};

export default StoreItem;
