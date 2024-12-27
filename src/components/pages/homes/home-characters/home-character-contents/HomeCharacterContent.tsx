import Image from "next/image";
import { useMediaQuery } from "react-responsive";

import { Button } from "@/components/ui/Button";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import HomeCharacterFaction from "./HomeCharacterFaction";
import HomeCharacterLevel from "./HomeCharacterLevel";
import HomeCharacterSkill from "./HomeCharacterSkill";

const HomeCharacterContent = () => {
  const [mounted] = useCheckHydrationMismatch();

  const isMobile = useMediaQuery({
    query: `(max-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  if (!mounted) return;

  return (
    <div className="flex flex-col-reverse items-center gap-6 lg:flex-row">
      <div className="flex h-full w-full flex-col items-center justify-between gap-2 lg:w-[45%]">
        <p className="mb-4 font-utmSpring text-5xl text-[#6B0E01] lg:text-8xl">
          Lưu Quang
        </p>
        <HomeCharacterLevel />

        <Image
          alt="divider"
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/character-info-divider-pattern.png`}
          width={480}
          height={70}
          className="w-[220px] md:h-full md:w-[750px]"
        />

        <HomeCharacterFaction />
        <HomeCharacterSkill />

        <Button variant="primary" className="mt-6 h-11 px-8 py-4 text-xl">
          Xem chi tiết
        </Button>
      </div>

      <div className="relative h-full w-full lg:w-[55%]">
        {isMobile ? (
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/home/full-character-sample.png`}
            alt="character"
            width={390}
            height={427}
            className="h-full w-full"
          />
        ) : (
          <>
            <div className="absolute bottom-0 left-0 z-[3] h-1/2 w-full bg-gradient-to-b from-transparent to-[#F4F4ED] lg:h-1/4" />
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/big-character-sample.png`}
              alt="character"
              width={1000}
              height={1400}
              className="h-full"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default HomeCharacterContent;
