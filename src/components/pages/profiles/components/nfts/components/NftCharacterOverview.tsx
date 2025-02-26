"use client";
import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { useAppSelector } from "@/hooks/store";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const NftCharacterOverview = () => {
  const listNftOwn = useAppSelector((state) => state.profile.listNftOwn);
  const currentIndex = useAppSelector(
    (state) => state.profile.currentIndexChar,
  );

  return (
    <div className="z-10 mb-8 flex flex-col items-center justify-center gap-8 lg:mt-4">
      <p className="text-2xl font-bold">
        Số lượng: {listNftOwn[currentIndex]?.quantity || 0} nhân vật
      </p>
      <div className="flex flex-col items-center justify-center gap-4">
        <h3 className="font-garamond text-2xl font-bold text-[#6B0E01]">
          Nhận thưởng
        </h3>
        <Button className="relative h-[58px] w-full rounded-2xl border border-solid border-[#E5BA54] bg-[#6B0E01] px-6 shadow-[0_0_10px_0_#FDCB5A66] lg:px-12">
          <div className="absolute h-[58px] w-full overflow-hidden rounded-2xl shadow-[0_0_10px_0_#FDCB5A]">
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/bg-button-receive-ruby.png`}
              alt="button-bg"
              fill
              className="object-cover"
            />
          </div>
          <div className="inline-flex items-center justify-center gap-2">
            <p className="profile-text-color text-xl font-bold lg:text-2xl">
              700
            </p>
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
              alt="ruby"
              width={20}
              height={20}
            />
          </div>
        </Button>
      </div>
    </div>
  );
};

export default NftCharacterOverview;
