import React from "react";
import Image from "next/image";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { IRoadmapItem } from "@/types/landingPage";

const RoadmapThumbnailGrid = ({ data }: { data: IRoadmapItem }) => {
  const [roadmapItem1, roadmapItem2, roadmapItem3, roadmapItem4, roadmapItem5] =
    data.data;

  const renderRoadmapContent = (content: Array<string>) => {
    return content.map((item, index, contents) => (
      <span className="text-xl leading-snug" key={index}>
        {contents.length > 1 && "* "} {item}
      </span>
    ));
  };

  return (
    <div className="flex w-full flex-col gap-10">
      <div className="relative flex h-[500px] w-full gap-10 overflow-hidden [clip-path:polygon(0%_0,100%_0%,100%_75%,0%_100%)]">
        <div className="absolute left-0 top-0 flex h-full w-[38%] items-center justify-center bg-[#EDADC7] [clip-path:polygon(0%_0,94%_0%,68%_100%,0%_100%)]">
          <span
            className="-translate-x-[20%] font-oswald text-[168px] font-bold text-[#000500]"
            style={{ writingMode: "sideways-lr" }}
          >
            {data.year}
          </span>
        </div>
        <div
          className="group absolute right-0 top-0 h-full w-[72%] cursor-pointer bg-cover bg-center [clip-path:polygon(15%_0,100%_0%,100%_75%,1%_100%)]"
          style={{
            backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmapItem1.thumbnailImage})`,
          }}
        >
          <div className="relative flex h-full w-full origin-bottom scale-y-0 bg-[#5171A5] pl-[18%] pt-[4%] transition-all duration-500 ease-in-out group-hover:scale-y-100">
            <div className="flex w-[55%] flex-col gap-4 text-whiteBase">
              <span className="text-[32px] font-bold leading-snug">
                {roadmapItem1.title}
              </span>
              {renderRoadmapContent(roadmapItem1.content)}
            </div>
            <div className="absolute -right-[8%] bottom-0 w-[50%]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmapItem1.image}`}
                alt="character"
                width={480}
                height={480}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
      <div className="-mt-28 flex h-[540px] w-full gap-10 overflow-hidden [clip-path:polygon(0%_20%,100%_0%,100%_100%,0%_85%)]">
        <div
          className="group w-2/3 cursor-pointer bg-cover bg-center"
          style={{
            backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmapItem2.thumbnailImage})`,
          }}
        >
          <div className="relative flex h-full w-full origin-bottom scale-y-0 overflow-hidden bg-[#5171A5] pl-[6%] pt-[16%] transition-all duration-500 ease-in-out group-hover:scale-y-100">
            <div className="flex w-[60%] flex-col gap-4 text-whiteBase">
              <span className="text-[32px] font-bold leading-snug">
                {roadmapItem2.title}
              </span>
              {renderRoadmapContent(roadmapItem2.content)}
            </div>
            <div className="absolute -right-[8%] bottom-0 w-[50%]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmapItem2.image}`}
                alt="character"
                width={480}
                height={480}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
        <div
          className="group w-1/3 cursor-pointer bg-cover bg-center"
          style={{
            backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmapItem3.thumbnailImage})`,
          }}
        >
          <div className="flex h-full w-full origin-bottom scale-y-0 flex-col items-center justify-center gap-6 bg-[#5171A5] pl-[6%] pt-[8%] transition-all duration-500 ease-in-out group-hover:scale-y-100">
            <div className="w-[110px]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmapItem3.image}`}
                alt="crown"
                width={480}
                height={480}
                className="h-auto w-full"
              />
            </div>
            <div className="flex max-w-[90%] flex-1 flex-col gap-4 text-whiteBase">
              <span className="text-[32px] font-bold leading-snug">
                {roadmapItem3.title}
              </span>
              {renderRoadmapContent(roadmapItem3.content)}
            </div>
          </div>
        </div>
      </div>
      <div className="-mt-20 flex h-[580px] w-full gap-10 overflow-hidden [clip-path:polygon(0%_0,100%_14%,100%_100%,0%_100%)]">
        <div
          className="group w-1/3 cursor-pointer bg-cover bg-center"
          style={{
            backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmapItem4.thumbnailImage})`,
          }}
        >
          <div className="flex h-full w-full origin-bottom scale-y-0 flex-col items-center justify-center gap-6 bg-[#5171A5] pl-[6%] pt-[8%] transition-all duration-500 ease-in-out group-hover:scale-y-100">
            <div className="w-[88px]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmapItem4.image}`}
                alt="arrow"
                width={480}
                height={480}
                className="h-auto w-full"
              />
            </div>
            <div className="flex max-w-[90%] flex-1 flex-col gap-4 text-whiteBase">
              <span className="text-[32px] font-bold leading-snug">
                {roadmapItem4.title}
              </span>
              {renderRoadmapContent(roadmapItem4.content)}
            </div>
          </div>
        </div>
        <div
          className="group w-2/3 cursor-pointer bg-cover bg-center"
          style={{
            backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmapItem5.thumbnailImage})`,
          }}
        >
          <div className="relative flex h-full w-full origin-bottom scale-y-0 bg-[#5171A5] pl-[6%] pt-[12%] transition-all duration-500 ease-in-out group-hover:scale-y-100">
            <div className="flex w-[60%] flex-col gap-4 text-whiteBase">
              <span className="text-[32px] font-bold leading-snug">
                {roadmapItem5.title}
              </span>
              {renderRoadmapContent(roadmapItem5.content)}
            </div>
            <div className="absolute -right-[8%] bottom-0 w-[50%]">
              <Image
                src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${roadmapItem5.image}`}
                alt="character"
                width={480}
                height={480}
                className="h-auto w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoadmapThumbnailGrid;
