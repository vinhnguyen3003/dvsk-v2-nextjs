import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

interface LevelUpBannerProps {
  currentLevel: number;
  nextLevelLabel: string;
}

export const LevelUpBanner = ({
  currentLevel,
  nextLevelLabel,
}: LevelUpBannerProps) => {
  return (
    <div className="relative flex w-full flex-1 flex-col items-center justify-center rounded-2xl py-10 lg:h-[324px] lg:w-[672px]">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/level-up-banner-${currentLevel}.svg`}
        alt="level-up"
        width={400}
        height={400}
        className="absolute z-[1] h-full w-full rounded-2xl object-cover"
      />
      <div className="z-[2] flex w-1/2 flex-col items-center justify-center gap-3 px-4 text-center md:px-12 lg:px-16">
        <h3 className="font-bold text-[#EDCC7F] [text-shadow:0_0_10_0_#FFFFFF66] md:text-2xl lg:text-[32px]">
          Thăng cấp <br /> {nextLevelLabel}
        </h3>
        <p className="text-sm font-semibold text-white lg:text-base">
          Chúc mừng! Bạn đã đủ điều kiện thăng cấp. Bạn có đồng ý không?
        </p>
        <Button variant="primary">Đồng ý</Button>
      </div>
    </div>
  );
};
