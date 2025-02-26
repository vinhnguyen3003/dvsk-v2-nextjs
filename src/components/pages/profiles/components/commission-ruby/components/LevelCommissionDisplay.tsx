import Image from "next/image";
import Link from "next/link";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const LevelCommissionDisplay = () => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-4 lg:flex-row">
      <div className="relative h-24 w-full overflow-hidden rounded-2xl border border-solid border-[#A2AFB1] bg-[#A2AFB1]">
        <div className="absolute h-full w-full overflow-hidden opacity-50">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/level-bg.png`}
            alt="background"
            fill
            className="object-cover"
          />
        </div>
        <div className="z-10 flex h-full items-center justify-center gap-4">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/profiles/emperor-seal.png`}
            alt="seal"
            width={200}
            height={200}
            quality={100}
            className="h-20 w-14 object-cover object-bottom"
          />
          <h2 className="bg-gradient-to-b from-[#741E06] to-[#B42700] bg-clip-text text-[40px] font-bold uppercase text-transparent">
            Tân binh
          </h2>
        </div>
      </div>
      <div className="relative flex h-24 w-full flex-col gap-4 rounded-2xl border border-solid border-[#A2AFB1] bg-gradient-to-b from-[#F4F4ED] to-[#D9DFE0] px-6 py-4">
        <h3 className="text-sm font-bold text-[#A63B2C] lg:text-xl">
          Số dư ruby
        </h3>
        <div className="flex items-center justify-between">
          <p className="font-garamond text-base font-medium">320</p>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="ruby"
            width={20}
            height={20}
          />
        </div>
      </div>
      <div className="relative flex h-24 w-full flex-col gap-4 rounded-2xl border border-solid border-[#A2AFB1] bg-gradient-to-b from-[#F4F4ED] to-[#D9DFE0] px-6 py-4">
        <h3 className="text-sm font-bold text-[#A63B2C] lg:text-xl">
          Ruby đã nhận
        </h3>
        <div className="flex items-center justify-between">
          <p className="font-garamond text-base font-medium">32,000</p>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
            alt="ruby"
            width={20}
            height={20}
          />
        </div>
      </div>
      <div className="relative flex h-24 w-full flex-col gap-4 rounded-2xl border border-solid border-[#A2AFB1] bg-gradient-to-b from-[#F4F4ED] to-[#D9DFE0] px-6 py-4">
        <h3 className="text-sm font-bold text-[#A63B2C] lg:text-xl">
          Lịch sử nhận thưởng
        </h3>
        <Link href="/" className="text-base font-bold underline">
          Xem chi tiết
        </Link>
      </div>
    </div>
  );
};

export default LevelCommissionDisplay;
