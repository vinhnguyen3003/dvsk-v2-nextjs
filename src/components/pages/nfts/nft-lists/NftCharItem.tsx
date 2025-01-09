import { Star } from "lucide-react";
import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import NftCharCloud from "./nft-char-images/NftCharCloud";
import { cn } from "@/utils";

const NftCharItem = ({
  level,
  name,
  isCenter,
}: {
  level: number;
  name: string;
  isCenter: boolean;
}) => {
  return (
    <div
      className={cn(
        "relative flex h-full w-full max-w-[400px] flex-1 items-end justify-center overflow-hidden transition-all duration-300 ease-in-out",
        isCenter
          ? "h-full scale-0 lg:scale-x-[1.05] lg:scale-y-[.75] xl:scale-y-[.9]"
          : "h-[400px] lg:h-[450px] xl:h-[500px]",
      )}
    >
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/character-${level}-star-bg.png`}
        alt={`bg-${level}-star`}
        width={450}
        height={550}
        className="z-60 absolute h-full w-full"
      />

      <NftCharCloud />

      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/nfts/character-${level}-star-sample.png`}
        alt="character"
        width={400}
        height={640}
        className="absolute top-1/4 z-20 h-[500px] w-[400px] object-contain"
      />

      <div className="absolute bottom-0 left-0 z-30 h-3/5 w-full bg-gradient-to-b from-[#3065BA00] to-[#082C66]" />
      <div className="absolute bottom-[10%] left-1/2 z-40 flex translate-x-[-50%] flex-col items-center gap-2">
        <p className="whitespace-nowrap font-utmSpring text-4xl font-medium capitalize text-white md:text-6xl">
          {name}
        </p>
        <div className="my-3 flex gap-2">
          {new Array(level).fill(null).map((_, index) => (
            <Star
              key={index}
              className="h-5 w-5 fill-[#E5BA54] text-[#E5BA54] md:h-9 md:w-9"
            />
          ))}
        </div>
      </div>

      <div className="absolute z-50 h-full w-full">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/character-border.png`}
          alt="border"
          fill
        />
      </div>
    </div>
  );
};

export default NftCharItem;
