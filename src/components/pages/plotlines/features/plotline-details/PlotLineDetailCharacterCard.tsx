import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import NftCharCloud from "@/components/pages/nfts/nft-lists/nft-char-images/NftCharCloud";
import { cn } from "@/utils";

const PlotLineDetailCharacterCard = ({
  level,
  name,
  className,
}: {
  level: number;
  name: string;
  className?: string;
}) => {
  const overlayByLevel = () => {
    switch (level) {
      case 1:
        return <></>;
      case 2:
        return <></>;
      case 3:
        return (
          <>
            <div className="absolute bottom-0 left-0 z-10 h-full w-full bg-gradient-to-b from-[#0D49AA00] via-[#0D49AA00] to-[#082C66]" />
            <div className="absolute bottom-0 left-0 z-20 h-3/5 w-full bg-gradient-to-b from-[#3065BA00] to-[#082C66]" />
          </>
        );
      case 4:
        return (
          <>
            <div className="absolute bottom-0 left-0 z-10 h-full w-full bg-gradient-to-b from-[#9628BB00] via-[#9628BB00] to-[#480B67]" />
            <div className="absolute bottom-0 left-0 z-20 h-3/5 w-full bg-gradient-to-b from-[#8723A900] to-[#451F55]" />
          </>
        );
      case 5:
        return (
          <>
            <div className="absolute bottom-0 left-0 z-10 h-full w-full bg-gradient-to-b from-[#88251700] via-[#88251700] to-[#400801]" />
            <div className="absolute bottom-0 left-0 z-20 h-3/5 w-full bg-gradient-to-b from-[#C61B2700] to-[#400801]" />
          </>
        );
      default:
        return <></>;
    }
  };

  return (
    <div
      className={cn(
        "relative flex h-[400px] w-full flex-1 items-end justify-center overflow-hidden md:min-h-[550px] md:min-w-[304px] md:max-w-[304px]",
        className,
      )}
    >
      <div className="absolute h-full w-full">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/character-${level}-star-bg.png`}
          alt={`bg-${level}-star`}
          fill
          objectFit="cover"
        />
      </div>

      <div className="absolute inset-x-1/2 top-1/4 h-[500px] w-[355px] -translate-x-1/2">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/nfts/character-${level}-star-sample.png`}
          alt="character"
          fill
          objectFit="contain"
        />
      </div>

      <NftCharCloud />

      {/* Overlay Layer */}
      {overlayByLevel()}

      <div className="absolute bottom-10 left-1/2 z-30 flex -translate-x-1/2 flex-col items-center gap-1">
        <p className="whitespace-nowrap font-utmSpring text-[32px] font-medium capitalize leading-8 text-white lg:text-[40px] lg:leading-10">
          {name}
        </p>
        <div className="my-1 flex">
          {new Array(level).fill(null).map((_, index) => (
            <i key={index} className="icon-star text-[#E5BA54] lg:text-xl" />
          ))}
        </div>
      </div>
      {/* Border */}

      <div className="absolute z-50 h-full w-full">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/character-border.png`}
          alt="border"
          fill
          objectFit="cover"
        />
      </div>
    </div>
  );
};

export default PlotLineDetailCharacterCard;
