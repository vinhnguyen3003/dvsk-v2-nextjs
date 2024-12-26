import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { Star } from "lucide-react";

const NftListChar = () => {
  return (
    <div className="relative h-full w-full">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/nfts/banner-nft.png`}
        alt="character"
        width={1920}
        height={1080}
        className="absolute"
      />

      <div className="relative flex items-end justify-center overflow-hidden">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/nfts/bg-nft-3-star.png`}
          alt="bg-nft"
          width={450}
          height={550}
        />

        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/nfts/character-3-star-sample.png`}
          alt="character"
          width={400}
          height={640}
          className="absolute bottom-[-213px] right-[400px]"
        />

        <div className="absolute bottom-[60px] left-1/2 flex translate-x-[-50%] flex-col items-center">
          <p className="font-utmSpring text-6xl font-medium text-white">
            Ngô Lực
          </p>
          <div className="my-3 flex gap-2">
            <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54] md:h-9 md:w-9" />
            <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54] md:h-9 md:w-9" />
            <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54] md:h-9 md:w-9" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NftListChar;
