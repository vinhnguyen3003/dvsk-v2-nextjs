import Image from "next/image";
import React from "react";

import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomePartnersItem from "./HomePartnersItem";

const HomePartners = () => {
  const listPartner = [
    { image: "development-team-sample.png", name: "Nguyễn Văn A", role: "CEO" },
    { image: "development-team-sample.png", name: "Nguyễn Văn B", role: "CTO" },
    {
      image: "development-team-sample.png",
      name: "Nguyễn Văn C",
      role: "FE Development",
    },
    {
      image: "development-team-sample.png",
      name: "Nguyễn Văn D",
      role: "BE Development",
    },
  ];

  return (
    <div className="relative flex flex-col items-center justify-center py-20 md:h-[1080px] md:py-40">
      <Image
        alt="sponsors-image"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/sponsors-bg.png`}
        width={1608}
        height={654}
        className="absolute h-full w-full"
      />
      <Image
        alt="sponsors-bg-blur-image"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/sponsors-bg-blur.png`}
        width={1608}
        height={654}
        className="absolute top-0 h-full w-full"
      />

      <div className="relative h-full w-full px-4 md:px-6">
        <div className="mb-6 w-full text-center md:mb-20">
          <TitleTag>
            <p>Đối Tác Và Tài Trợ</p>
          </TitleTag>
        </div>
        <div className="grid w-full grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
          {listPartner.map((item, index) => {
            return <HomePartnersItem item={item} key={index} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default HomePartners;
