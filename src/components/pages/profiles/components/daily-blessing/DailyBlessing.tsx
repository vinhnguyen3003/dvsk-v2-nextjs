"use client";

import Image from "next/image";
import Link from "next/link";
import { useAccount } from "wagmi";

import SmallTitleTextBox from "@/components/commons/SmallTitleTextBox";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { formatCommaAndDotForBalance } from "@/utils/format";
import DailyBlessingButton from "./features/DailyBlessingButton";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import LoadingModal from "@/components/commons/LoadingModal";

const DailyBlessing = () => {
  const { address } = useAccount();
  const [openLoading, setOpenLoading] = useState(false);
  const claimedAmount = useAppSelector((state) => {
    const data = state.profile.userData.claimedAmount;
    return formatCommaAndDotForBalance(data);
  });
  const maxClaimableAmount = useAppSelector(
    (state) => state.profile.userData.maxClaimableAmount,
  );
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  return (
    <section className="relative mt-7 h-[800px] w-full overflow-hidden rounded-lg md:mt-12 lg:h-[530px]">
      <div className="absolute -z-10 h-full w-full shadow-[0px_0px_40px_0px_#6B7F8233]">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/daily-blessing-bg.png`}
          alt="DailyBlessing"
          fill
          className="object-cover blur-sm lg:object-fill lg:blur-[2px]"
        />
      </div>
      <div className="absolute -z-0 h-full w-full bg-gradient-to-b from-transparent to-[#000500] lg:bg-gradient-to-r lg:from-[#000500] lg:to-transparent" />

      <div className="absolute -bottom-[38%] right-0 hidden h-[750px] w-[700px] lg:block 2xl:right-[5%]">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/daily-blessing-npc.png`}
          alt="daily-blessing-character"
          fill
          className="object-cover"
        />
      </div>

      <div className="z-10 flex h-full items-center justify-center lg:w-1/2">
        <div className="flex flex-col items-center justify-center lg:gap-6">
          <div className="absolute top-12 flex items-center justify-center lg:top-20">
            <SmallTitleTextBox>
              <h3 className="profile-text-color z-10 text-sm font-bold uppercase sm:text-lg md:text-xl lg:text-[32px]">
                Chúc phúc hàng ngày
              </h3>
            </SmallTitleTextBox>
          </div>

          <div className="z-0 mr-16 mt-12 w-[80%] sm:mr-24 sm:w-[67%] md:w-[57%] lg:hidden">
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/daily-blessing-npc.png`}
              alt="daily-blessing-character"
              layout="responsive"
              width={300}
              height={500}
              className="object-cover"
            />
          </div>

          <div className="z-10 flex flex-col items-center justify-center gap-4 px-2 lg:mt-20 lg:gap-6">
            <p className="profile-text-color text-center text-sm font-semibold md:text-base lg:text-lg">
              Hôm nay bạn chưa nhận được phần thưởng của mình sao?
              <br /> Hãy điểm danh ngay để nhận quà liền tay nào!
            </p>
            <Button
              variant="primary"
              onClick={() => setOpenLoading(!openLoading)}
            >
              Toggle Loading
            </Button>
            <DailyBlessingButton />
            <Link
              href="/profile/history-blessing"
              className="text-base font-semibold text-[#E5BA54] underline md:text-lg lg:text-2xl"
            >
              Xem lịch sử nhận
            </Link>
            {address && isConnectedWallet && (
              <p className="profile-text-color inline-flex text-center text-sm font-semibold text-white md:text-base lg:text-lg">
                Số dư Ruby nhận được:&nbsp;
                {claimedAmount}/{maxClaimableAmount}&nbsp;
                <Image
                  src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
                  alt="ruby"
                  width={14}
                  height={14}
                  className="mb-1.5"
                />
              </p>
            )}
          </div>
        </div>
      </div>
      <LoadingModal open={openLoading} onOpenChange={setOpenLoading} />
    </section>
  );
};

export default DailyBlessing;
