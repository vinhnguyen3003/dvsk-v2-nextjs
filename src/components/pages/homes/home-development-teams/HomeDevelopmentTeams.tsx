import Image from "next/image";
import React from "react";

import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomeDevelopmentTeamsItem from "./HomeDevelopmentTeamsItem";

const HomeDevelopmentTeams = () => {
  const listDevelopmentTeam = [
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
    {
      image: "development-team-sample.png",
      name: "Nguyễn Văn E",
      role: "Tester",
    },
    {
      image: "development-team-sample.png",
      name: "Nguyễn Văn F",
      role: "Designer",
    },
    {
      image: "development-team-sample.png",
      name: "Nguyễn Văn G",
      role: "FE Development",
    },
    {
      image: "development-team-sample.png",
      name: "Nguyễn Văn H",
      role: "BE Development",
    },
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
            return <HomeDevelopmentTeamsItem item={item} key={index} />;
          })}
        </div>
      </div>
    </div>
  );
};

export default HomeDevelopmentTeams;
