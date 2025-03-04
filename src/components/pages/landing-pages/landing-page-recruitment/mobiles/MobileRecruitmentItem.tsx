import React from "react";
import Image from "next/image";
import { RecruitmentInfoViewType } from "@/types/landingPage";
import { cn } from "@/utils";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useIntersectionObserver } from "@/hooks/useIntersectionObserver";

const MobileRecruitmentItem = ({
  recruitment,
}: {
  recruitment: {
    type: RecruitmentInfoViewType;
    data: Array<string>;
    bgStyle: string;
    image: string;
  };
}) => {
  const { isIntersecting: isIntersectingTitle, ref: titleRef } =
    useIntersectionObserver({
      threshold: 0.5,
    });
  const { isIntersecting: isIntersectingContent, ref: contentRef } =
    useIntersectionObserver({
      threshold: 0.5,
    });

  return (
    <div
      key={recruitment.type}
      className={cn(
        "sticky top-0 z-[-1] flex flex-col items-center gap-2 overflow-hidden bg-[#512D38] px-6",
        recruitment.bgStyle,
      )}
    >
      <div ref={titleRef} className="max-w-[320px] pt-20">
        <div className="h-[100px] overflow-hidden">
          <span
            className={cn(
              "inline-block translate-y-[100px] font-utmSpring text-[70px] leading-none text-whiteBase transition-transform duration-500 ease-in-out",
              isIntersectingTitle && "translate-y-0",
            )}
          >
            {recruitment.data[0]}
          </span>
        </div>
        <div className="h-[100px] overflow-hidden">
          <span
            className={cn(
              "inline-block translate-y-[100px] font-utmSpring text-[70px] leading-none text-whiteBase transition-transform duration-500 ease-in-out",
              isIntersectingTitle && "translate-y-0",
            )}
          >
            {recruitment.data[1]}
          </span>
        </div>
      </div>
      <div
        ref={contentRef}
        className={cn(
          "max-w-[320px] text-center text-base leading-relaxed text-whiteBase opacity-0 transition-opacity duration-500 ease-in-out",
          isIntersectingContent && "opacity-100",
        )}
      >
        {recruitment.data[2]}
      </div>
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${recruitment.image}`}
        alt="character"
        width={800}
        height={1080}
        className={cn(
          "h-auto w-full max-w-[360px]",
          recruitment.type === RecruitmentInfoViewType.Left
            ? "-translate-x-10"
            : "mt-4 translate-x-12",
        )}
      />
    </div>
  );
};

export default MobileRecruitmentItem;
