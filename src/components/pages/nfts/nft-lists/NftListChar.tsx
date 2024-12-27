"use client";

import Image from "next/image";

import { Button } from "@/components/ui/Button";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import NftCharCarousel from "./NftCharCarousel";

const NftListChar = () => {
  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-8">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/nfts/banner-nft.png`}
        alt="character"
        width={1920}
        height={1080}
        className="absolute h-full w-full"
      />

      <NftCharCarousel />

      <div className="container bottom-0 z-10 flex flex-col items-center justify-center gap-5 px-8 pb-20 md:px-16 xl:px-32">
        <p className="text-2xl font-bold">Số lượng: 2 nhân vật</p>
        <p className="text-center text-2xl">
          <span className="font-bold">CHI TIẾT NHÂN VẬT : </span>
          Lưu Quang là một trong những người lãnh đạo thành lập nên Tây Quang
          Thành. Thông thạo sông nước, quen thuộc núi rừng, được một vị kỳ nhân
          nhận làm học trò và tu luyện nơi non xanh nước biếc...
        </p>

        <Button variant="primary" className="h-[46px] px-12">
          Xem Thêm
        </Button>
      </div>
    </div>
  );
};

export default NftListChar;
