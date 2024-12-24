import Image from "next/image";
import React from "react";

import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomePartners = () => {
  const listPartner = [
    { image: "skill-1.png", name: "Nguyễn Văn A", role: "CEO" },
    { image: "skill-2.png", name: "Nguyễn Văn B", role: "CTO" },
    { image: "skill-3.png", name: "Nguyễn Văn C", role: "FE Development" },
    { image: "skill-4.png", name: "Nguyễn Văn D", role: "BE Development" },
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
            return (
              <div
                key={index}
                className="rounded-2xl bg-whiteBase font-medium text-black"
              >
                <div className="h-[100px] w-full rounded-2xl md:h-[224px]">
                  <Image
                    alt={item.name}
                    src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${item.image}`}
                    width={300}
                    height={224}
                    className="h-full w-full rounded-t-2xl object-cover"
                  />
                </div>
                <div className="p-2 md:p-6">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HomePartners;
