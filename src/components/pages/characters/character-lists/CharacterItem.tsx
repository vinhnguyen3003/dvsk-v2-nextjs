import React, { useMemo } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Star } from "lucide-react";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { ICharacterItem } from "@/types/character";
import { cn } from "@/utils";

const CharacterItem = ({ data }: { data: ICharacterItem }) => {
  const router = useRouter();

  const handleClickCard = () => {
    router.push(`/character/${data.id}`);
  };

  const byLevelThemeData = useMemo(() => {
    switch (data.level) {
      case 5:
        return {
          bgImage: "five-star-card-bg.png",
          overlayStyle: "to-[#400801]",
        };
      case 4:
        return {
          bgImage: "four-star-card-bg.png",
          overlayStyle: "to-[#451F55]",
        };
      case 3:
        return {
          bgImage: "three-star-card-bg.png",
          overlayStyle: "to-[#082C66]",
        };
      default:
        return {
          bgImage: "three-star-card-bg.png",
          overlayStyle: "to-[#082C66]",
        };
    }
  }, [data]);

  return (
    <div
      className="relative cursor-pointer rounded-lg bg-white p-4"
      onClick={handleClickCard}
    >
      <div className="relative mb-6 h-[350px] w-full overflow-hidden rounded-lg sm:h-[400px]">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/models/3D/${data.model}`}
          alt="character"
          width={380}
          height={400}
          className="absolute -bottom-[22%] left-0 z-10 h-full w-full scale-[160%] object-contain object-bottom sm:top-[22%] sm:h-auto sm:scale-150 sm:object-cover"
        />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/${byLevelThemeData.bgImage}`}
          alt="card-bg"
          width={380}
          height={400}
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        />
        <div
          className={cn(
            "absolute inset-0 z-20 bg-gradient-to-b from-[#88251700]",
            byLevelThemeData.overlayStyle,
          )}
        />
      </div>
      <div className="relative z-10 flex flex-col gap-3">
        <span className="text-3xl font-bold text-[#000500]">{data.name}</span>
        <div className="flex gap-1">
          {new Array(data.level || 0).fill(null).map((_, index) => (
            <Star
              key={index}
              className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54]"
            />
          ))}
        </div>
        <span className="mt-2 text-xl text-[#7F5900]">Xem thêm</span>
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

export default CharacterItem;
