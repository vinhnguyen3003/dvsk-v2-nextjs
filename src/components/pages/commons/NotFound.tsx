import Image from "next/image";
import Link from "next/link";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const NotFound = () => {
  return (
    <div className="relative h-screen w-full">
      <div className="absolute h-full w-full">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/coming-soon-bg.png`}
          alt="coming-soon-bg"
          fill
          objectFit="cover"
          className="-z-10"
        />
        <div className="z-0 h-full w-full bg-gradient-to-r from-black via-black to-transparent" />
      </div>
      <div className="relative z-10 flex h-full w-full items-center justify-center">
        <div className="flex flex-col items-center justify-center gap-6 lg:gap-8">
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
            alt="logo"
            width={300}
            height={300}
            className="-mb-20 h-56 w-[300px] object-cover lg:h-96 lg:w-96"
          />
          <h1 className="text-center font-utmSpring text-[32px] text-[#FDCB5A] lg:text-5xl">
            Không tìm thấy trang
          </h1>
          <Link
            href="/home"
            className="inline-flex h-[46px] items-center justify-center gap-2 rounded-lg bg-gradient-to-b from-[#be0d0d] to-[#6b0e01] px-12 py-2.5"
          >
            <div className="font-garamond text-xl font-bold text-[#f6dfa9]">
              Về trang chủ
            </div>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
