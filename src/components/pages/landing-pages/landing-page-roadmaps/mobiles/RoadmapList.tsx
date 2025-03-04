import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { IRoadmapItem } from "@/types/landingPage";

const RoadmapList = ({ data }: { data: IRoadmapItem }) => {
  return (
    <div>
      <div className="w-full text-center font-oswald text-[100px] font-bold text-[#2B3334]">
        {data.year}
      </div>
      <div className="flex flex-col gap-12">
        {data.data.map((roadmap, index) => (
          <div className="flex flex-col gap-6 text-[#000500]" key={index}>
            <div className="flex h-[200px] w-full items-end justify-center rounded-xl bg-[#5171A5] md:h-[300px]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmap.image}`}
                alt="character"
                width={200}
                height={200}
                className="h-[90%] w-auto"
              />
            </div>
            <span className="text-2xl font-bold">{roadmap.title}</span>
            <p className="text-justify text-sm font-medium leading-relaxed">
              {roadmap.content}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RoadmapList;
