import { useMemo } from "react";
import { Star } from "lucide-react";
import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { cn } from "@/utils";
import NftCloudGraphic from "./NftCloudGraphic";
import { IProfileNftCard } from "@/types/profile";

const NftCharacterCard = ({
  isCenter,
  data,
}: {
  isCenter: boolean;
  data: IProfileNftCard;
}) => {
  const blurBackgroundClassName = useMemo(() => {
    switch (data?.level) {
      case 5:
        return "from-[#C61B2700] to-[#400801]";
      case 4:
        return "from-[#8723A900] to-[#451F55]";
      case 3:
        return "from-[#3065BA00] to-[#082C66]";
      default:
        return "";
    }
  }, [data?.level]);

  return (
    <div
      className={cn(
        "relative flex h-[550px] w-full max-w-[400px] flex-1 items-end justify-center overflow-hidden transition-all duration-300 ease-in-out",
        isCenter ? "lg:h-[90%]" : "lg:h-[450px] xl:h-[500px]",
      )}
    >
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/character-${data.level}-star-bg.png`}
        alt={`bg-${data.level}-star`}
        width={450}
        height={550}
        className="z-60 absolute h-full w-full object-cover"
      />

      <NftCloudGraphic />

      <div className="absolute top-[40%] z-20 flex h-full w-full scale-[200%] items-center justify-center">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/models/3D/${data.model}`}
          alt="character"
          fill
          className="object-scale-down object-top"
        />
      </div>

      <div
        className={cn(
          "absolute bottom-0 left-0 z-30 h-3/5 w-full bg-gradient-to-b",
          blurBackgroundClassName,
        )}
      />
      <div className="absolute bottom-[10%] left-1/2 z-40 flex translate-x-[-50%] flex-col items-center gap-2">
        <p className="whitespace-nowrap font-utmSpring text-4xl font-medium capitalize text-white md:text-6xl">
          {data.name}
        </p>
        <div className="my-3 flex gap-2">
          {new Array(data.level).fill(null).map((_, index) => (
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

export default NftCharacterCard;
