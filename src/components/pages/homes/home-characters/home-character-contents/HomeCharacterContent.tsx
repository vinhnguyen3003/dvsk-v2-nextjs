import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/Button";
import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import HomeCharacterFaction from "./HomeCharacterFaction";
import HomeCharacterLevel from "./HomeCharacterLevel";
import HomeCharacterSkill from "./HomeCharacterSkill";
import { ICharacterItem } from "@/types/character";

const HomeCharacterContent = ({ character }: { character: ICharacterItem }) => {
  const [mounted] = useCheckHydrationMismatch();
  const { push } = useRouter();

  const isMobile = useMediaQuery({
    query: `(max-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  if (!mounted) return;

  const handleRedirectToCharDetail = (id: string) => {
    push(`/character/${id}`);
  };
  return (
    <div className="flex flex-col-reverse items-center gap-6 lg:flex-row">
      <div className="flex h-full w-full flex-col items-center justify-between gap-4 md:gap-6 lg:w-[45%]">
        <p className="font-utmSpring text-5xl text-[#6B0E01] lg:text-8xl">
          {character.name}
        </p>

        <HomeCharacterLevel level={character.level} />

        <Image
          alt="divider"
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/character-info-divider-pattern.png`}
          width={480}
          height={70}
          className="w-[220px] md:h-full md:w-[400px]"
        />

        <HomeCharacterFaction faction={character.castle} />
        <HomeCharacterSkill skills={character.skills} />

        <Button
          onClick={() => {
            handleRedirectToCharDetail(character.id);
          }}
          variant="primary"
          className="h-11 px-6 py-3 text-base md:px-8 md:py-4 md:text-xl"
        >
          Xem chi tiết
        </Button>
      </div>

      <div className="relative w-full overflow-hidden md:h-screen md:max-h-[1000px] md:w-[55%]">
        {isMobile ? (
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/models/3D/${character.model}`}
            alt="character"
            width={390}
            height={427}
            className="relative h-auto w-full translate-y-10 scale-110"
          />
        ) : (
          <>
            <div className="absolute bottom-0 left-0 z-[3] h-1/2 w-full bg-gradient-to-b from-transparent to-[#F4F4ED] lg:h-1/4" />
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/models/3D/${character.model}`}
              alt="character"
              width={1000}
              height={1400}
              className="relative top-[26%] h-auto w-full scale-150"
            />
          </>
        )}
      </div>
    </div>
  );
};

export default HomeCharacterContent;
