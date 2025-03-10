import Image from "next/image";
import React from "react";

import TitleTag from "@/components/commons/TitleTag";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import HomeDevelopmentTeamsItem from "./HomeDevelopmentTeamsItem";

const HomeDevelopmentTeams = () => {
  const listDevelopmentTeam = [
    { image: "huynh-thanh-hoa.png", name: "Huỳnh Thành Hoa", role: "CEO" },
    { image: "nguyen-quang-linh.png", name: "Nguyễn Quang Linh", role: "CTO" },
    {
      image: "nguyen-khanh-trinh.png",
      name: "Nguyễn Khánh Trình",
      role: "Product Team Leader",
    },
    {
      image: "nguyen-ba-khanh.png",
      name: "Nguyễn Bá Khánh",
      role: "Engineering Team Leader",
    },
    {
      image: "le-tuan-khang.png",
      name: "Lê Tuấn Khang",
      role: "Design Team Leader",
    },
    { image: "nguyen-van-an.png", name: "Nguyễn Văn An", role: "Backend Dev" },
    {
      image: "nguyen-hoang-huy.png",
      name: "Nguyễn Hoàng Huy",
      role: "Frontend Dev",
    },
    { image: "nguyen-duc-chinh.png", name: "Nguyễn Đức Chinh", role: "Design" },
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
