import Image from "next/image";
import React from "react";

import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const HomeDevelopmentTeams = () => {
  const listDevelopmentTeam = [
    { image: "skill-1.png", name: "Nguyễn Văn A", role: "CEO" },
    { image: "skill-2.png", name: "Nguyễn Văn B", role: "CTO" },
    { image: "skill-3.png", name: "Nguyễn Văn C", role: "FE Development" },
    { image: "skill-4.png", name: "Nguyễn Văn D", role: "BE Development" },
    { image: "skill-4.png", name: "Nguyễn Văn E", role: "Tester" },
    { image: "skill-3.png", name: "Nguyễn Văn F", role: "Designer" },
    { image: "skill-2.png", name: "Nguyễn Văn G", role: "FE Development" },
    { image: "skill-1.png", name: "Nguyễn Văn H", role: "BE Development" },
  ];

  return (
    <div className="relative flex h-full flex-col items-center justify-center py-20 md:py-40">
      <Image
        alt="development-team"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/development-team-bg.png`}
        width={1608}
        height={654}
        className="absolute right-0 h-full w-full"
      />

      <Image
        alt="development-team"
        src={`${GET_STATIC_IMAGE_URL}/assets/images/home/development-team-bg-blur.png`}
        width={1608}
        height={654}
        className="absolute right-0 h-full w-full"
      />

      <div className="relative h-full w-full px-4 md:px-6">
        <div className="mb-6 w-full text-center md:mb-20">
          <TitleTag>
            <p>Đội Ngũ Phát Triển</p>
          </TitleTag>
        </div>

        <div className="grid w-full grid-cols-2 gap-2 md:gap-4 lg:grid-cols-4">
          {listDevelopmentTeam.map((item, index) => {
            return (
              <div
                key={index}
                className="rounded-2xl bg-whiteBase p-2 text-base font-medium text-black md:p-6 md:text-2xl"
              >
                <div className="mb-3 h-[121px] w-full rounded-2xl md:mb-8 md:h-[200px] md:w-full">
                  <Image
                    alt={item.name}
                    src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${item.image}`}
                    width={300}
                    height={224}
                    className="h-full w-full rounded-2xl object-cover"
                  />
                </div>
                <p className="mb-2 md:mb-4">{item.name}</p>
                <p>{item.role}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default HomeDevelopmentTeams;
