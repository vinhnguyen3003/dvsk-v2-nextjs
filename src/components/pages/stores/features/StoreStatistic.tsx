"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { formatCommaAndDotForBalance } from "@/utils/format";
import { useBoundActions } from "@/hooks/useBoundActions";
import { RUBY_CONVERSION_SECTION_ID } from "@/constants/profile";

const StoreStatistic = () => {
  const { setProfileProps } = useBoundActions();
  const router = useRouter();
  const { rubyAmount } = useAppSelector((state) => state.profile.userData);
  const rubyAmountFormatted = formatCommaAndDotForBalance(rubyAmount);

  const handleLinkToDeposit = () => {
    setProfileProps({
      scrolledElement: RUBY_CONVERSION_SECTION_ID,
    });
    router.push("/profile");
  };

  return (
    <section className="relative flex w-full items-center justify-around overflow-hidden rounded-lg bg-[#560B01] p-4 md:px-12 md:py-8">
      <div className="absolute z-[1] h-full w-full">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/info-bg-section.png`}
          alt="box-info"
          fill
          className="object-cover"
        />
      </div>
      <div className="z-[2] flex flex-1 flex-col items-center gap-3">
        <h4 className="profile-text-color text-sm font-semibold md:text-xl lg:text-2xl">
          Số dư Ruby:
        </h4>
        <div className="flex items-center gap-2 md:gap-4">
          <h3 className="profile-text-color text-base font-extrabold leading-none md:text-3xl lg:text-[40px]">
            {rubyAmountFormatted}
          </h3>
          <span
            onClick={handleLinkToDeposit}
            className="cursor-pointer text-sm font-semibold leading-none text-[#FBE190] underline underline-offset-4 hover:opacity-80 lg:text-2xl"
          >
            Nạp thêm
          </span>
        </div>
      </div>
      <hr className="h-12 w-px bg-[#FBE190]" />
      <div className="z-[2] flex flex-1 flex-col items-center gap-3">
        <h4 className="profile-text-color text-sm font-semibold md:text-xl lg:text-2xl">
          Lịch sử mua:
        </h4>
        <Link
          href="/store/history"
          className="text-base font-bold text-[#FBE190] underline underline-offset-4 hover:opacity-80 lg:text-4xl"
        >
          Xem
        </Link>
      </div>
    </section>
  );
};

export default StoreStatistic;
