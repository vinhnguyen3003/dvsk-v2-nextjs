"use client";

import Image from "next/image";
import { useAccount } from "wagmi";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { formatCommaAndDotForBalance, formatTrxId } from "@/utils/format";
import ProfileInfoItem from "./ProfileInfoItem";

const ProfileInfo = () => {
  const { address } = useAccount();
  const rubyAmount = useAppSelector(
    (state) => state.profile.userData.rubyAmount,
  );
  const rubyAmountFormatted = address
    ? formatCommaAndDotForBalance(rubyAmount)
    : "0";
  const walletAddressFormatted = formatTrxId(address as string);

  return (
    <section className="relative flex w-full items-center overflow-hidden rounded-lg bg-[#400801] p-6 md:px-12 md:py-8">
      <div className="absolute h-[100px] w-full lg:h-[200px]">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/info-bg-section.png`}
          alt="box-info"
          fill
          className="object-cover"
        />
      </div>
      <ProfileInfoItem label="Địa chỉ ví" content={walletAddressFormatted} />
      <hr className="h-12 w-px bg-white" />
      <ProfileInfoItem label="Số lượng Ruby" content={rubyAmountFormatted} />
    </section>
  );
};

export default ProfileInfo;
