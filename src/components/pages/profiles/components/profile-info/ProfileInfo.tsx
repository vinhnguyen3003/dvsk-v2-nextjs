"use client";

import Image from "next/image";

import {
  EMPTY_DISPLAY_PATTERN,
  GET_STATIC_IMAGE_URL,
} from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { formatCommaAndDotForBalance, formatTrxId } from "@/utils/format";
import ProfileInfoItem from "./ProfileInfoItem";
import CopyButton from "@/components/commons/CopyButton";
import { USER_GENERATED_WALLET_TYPE } from "@/types/common";

const ProfileInfo = () => {
  const depositCryptoWalletAddress = useAppSelector(
    (state) =>
      state.authentication.profile.depositAddresses?.[
        USER_GENERATED_WALLET_TYPE.EVM
      ] || "",
  );
  const rubyAmount = useAppSelector(
    (state) => state.profile.userData.rubyAmount,
  );

  const rubyAmountFormatted = formatCommaAndDotForBalance(rubyAmount);
  const walletAddressFormatted = depositCryptoWalletAddress
    ? formatTrxId(depositCryptoWalletAddress)
    : EMPTY_DISPLAY_PATTERN;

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
            <ProfileInfoItem
              label="Địa chỉ ví nạp"
              content={walletAddressFormatted}
            />
            <CopyButton
              value={depositCryptoWalletAddress}
              className="text-whiteBase"
            />
          </div>
        </div>
        <hr className="h-12 w-px bg-white" />
        <ProfileInfoItem label="Số lượng Ruby" content={rubyAmountFormatted} />
      </div>
    </section>
  );
};

export default ProfileInfo;
