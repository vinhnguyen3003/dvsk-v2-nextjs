"use client";

import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { formatCommaAndDotForBalance, formatTrxId } from "@/utils/format";
import ProfileInfoItem from "./ProfileInfoItem";
import CopyButton from "@/components/commons/CopyButton";

const ProfileInfo = () => {
  const rubyAmount = useAppSelector(
    (state) => state.profile.userData.rubyAmount,
  );
  const refCode = useAppSelector((state) => state.authentication.profile?.code);

  const formattedRefCode = formatTrxId(refCode, 4);

  const rubyAmountFormatted = formatCommaAndDotForBalance(rubyAmount);

  return (
    <section className="relative flex w-full items-center overflow-hidden rounded-lg bg-[#400801] md:py-8">
      <div className="absolute h-[100px] w-full lg:h-[200px]">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/info-bg-section.png`}
          alt="box-info"
          fill
          className="object-cover"
        />
      </div>
      <div className="relative flex w-full items-center overflow-hidden rounded-lg py-2">
        <div className="flex w-1/2 justify-center">
          <div className="flex items-center">
            <ProfileInfoItem label="Mã giới thiệu" content={formattedRefCode} />
            <CopyButton value={refCode} className="text-whiteBase" />
          </div>
        </div>
        <hr className="h-12 w-px bg-white" />
        <ProfileInfoItem label="Số lượng Ruby" content={rubyAmountFormatted} />
      </div>
    </section>
  );
};

export default ProfileInfo;
