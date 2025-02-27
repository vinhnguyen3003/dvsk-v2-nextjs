import SmallTitleTextBox from "@/components/commons/SmallTitleTextBox";
import { Button } from "@/components/ui/Button";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import Image from "next/image";
import Link from "next/link";
import React from "react";

const DailyBlessing = () => {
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

      <div className="absolute -bottom-[75%] right-0 hidden h-[950px] w-[684px] lg:block">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/daily-blessing-character.png`}
          alt="daily-blessing-character"
          fill
          className="object-contain"
        />
      </div>

      <div className="z-10 flex h-full items-center justify-center lg:w-1/2">
        <div className="flex flex-col items-center justify-center lg:gap-10">
          <div className="absolute top-12 flex items-center justify-center lg:top-20">
            <SmallTitleTextBox>
              <h3 className="profile-text-color z-10 text-sm font-bold uppercase sm:text-lg md:text-xl lg:text-[32px]">
                Chúc phúc hàng ngày
              </h3>
            </SmallTitleTextBox>
          </div>

          <div className="z-0 mt-[72px] w-[75%] min-[400px]:w-1/2 sm:w-[40%] md:w-[35%] lg:hidden">
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/daily-blessing-character.png`}
              alt="daily-blessing-character"
              layout="responsive"
              width={300}
              height={500}
              className="object-cover"
            />
          </div>
          <div className="z-10 mt-8 flex flex-col items-center justify-center gap-6 px-2 lg:gap-10">
            <p className="profile-text-color text-center text-sm font-semibold md:text-base lg:text-lg">
              Hôm nay bạn chưa nhận được phần thưởng của mình sao?
              <br /> Hãy điểm danh ngay để nhận quà liền tay nào!
            </p>
            <Button
              variant="primary"
              className="relative h-[53px] w-[140px] overflow-hidden text-base font-semibold text-white md:text-lg lg:h-[63px] lg:w-[178px] lg:text-2xl"
            >
              Điểm danh
              <div className="absolute h-full w-full">
                <Image
                  src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/info-bg-section.png`}
                  alt="btn"
                  fill
                  className="object-cover object-left-top"
                />
              </div>
            </Button>
            <Link
              href="/"
              className="text-base font-semibold text-[#E5BA54] underline md:text-lg lg:text-2xl"
            >
              Xem lịch sử nhận
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DailyBlessing;
