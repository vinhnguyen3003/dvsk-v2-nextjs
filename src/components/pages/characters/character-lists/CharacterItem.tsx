import React from "react";
import { Star } from "lucide-react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useBoundActions } from "@/hooks/useBoundActions";

const CharacterItem = () => {
  const { setCharacterProps } = useBoundActions();

  const handleOpenCommingSoon = () => {
    setCharacterProps({
      isOpenCommingSoon: true,
    });
  };

  return (
    <div
      className="relative cursor-pointer rounded-lg bg-white p-4"
      onClick={handleOpenCommingSoon}
    >
      <div className="relative mb-6 h-[350px] w-full overflow-hidden rounded-lg sm:h-[400px]">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/2d/TranHungDao.png`}
          alt="character"
          width={380}
          height={400}
          className="absolute -bottom-[20%] left-0 z-10 h-full w-full object-contain object-bottom sm:-bottom-[15%] sm:h-auto sm:scale-150 sm:object-cover"
        />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/five-star-card-bg.png`}
          alt="card-bg"
          width={380}
          height={400}
          className="absolute inset-0 z-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 z-20 bg-gradient-to-b from-[#88251700] to-[#400801]" />
      </div>
      <div className="relative z-10 flex flex-col gap-3">
        <span className="text-3xl font-bold text-[#000500]">Trần Hưng Đạo</span>
        <div className="flex gap-1">
          <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54]" />
          <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54]" />
          <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54]" />
          <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54]" />
          <Star className="h-6 w-6 fill-[#E5BA54] text-[#E5BA54]" />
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
