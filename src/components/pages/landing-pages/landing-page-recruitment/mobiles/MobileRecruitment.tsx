import React from "react";
import Image from "next/image";
import { cn } from "@/utils";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { RecruitmentInfoViewType } from "@/types/landingPage";

const MobileRecruitment = () => {
  const recruitmentData = [
    {
      type: RecruitmentInfoViewType.Left,
      data: [
        "Xông Pha",
        "Trận Mạc",
        "Bạn sẽ trở thành vị tướng dũng cảm, dẫn dắt quân đội vào những trận chiến khốc liệt, mở rộng lãnh thổ, chiếm giữ các thành trì và thể hiện sức mạnh quân sự vượt trội để bảo vệ dân tộc.",
      ],
      bgStyle: "bg-[#512D38]",
      image: "left-character-recruitment.png",
    },
    {
      type: RecruitmentInfoViewType.Right,
      data: [
        "Xây Dựng",
        "Đất Nước",
        "Bạn sẽ hóa thân thành nhà lãnh đạo tài ba, quản lý tài nguyên một cách hiệu quả, phát triển các ngành công nghiệp, xây dựng công trình và phát triển kinh tế để xây dựng một đất nước thịnh vượng, vững mạnh.",
      ],
      bgStyle: "bg-[#1B4965]",
      image: "right-character-recruitment.png",
    },
  ];

  return (
    <div className="flex w-full flex-col">
      {recruitmentData.map((recruitmment) => (
        <div
          key={recruitmment.type}
          className={cn(
            "flex flex-col items-center gap-2 bg-[#512D38] px-6",
            recruitmment.bgStyle,
          )}
        >
          <div className="max-w-[320px] pt-20">
            <div className="h-[100px] overflow-hidden">
              <span
                className={cn(
                  "inline-block translate-y-[100px] font-utmSpring text-[70px] leading-none text-whiteBase transition-transform duration-500 ease-in-out",
                  true && "translate-y-0 delay-500",
                )}
              >
                {recruitmment.data[0]}
              </span>
            </div>
            <div className="h-[100px] overflow-hidden">
              <span
                className={cn(
                  "inline-block translate-y-[100px] font-utmSpring text-[70px] leading-none text-whiteBase transition-transform duration-500 ease-in-out",
                  true && "translate-y-0 delay-500",
                )}
              >
                {recruitmment.data[1]}
              </span>
            </div>
          </div>
          <div
            className={cn(
              "max-w-[320px] text-center text-base leading-relaxed text-whiteBase opacity-0 transition-opacity duration-500 ease-in-out",
              true && "opacity-100 delay-500",
            )}
          >
            {recruitmment.data[2]}
          </div>
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/landing-page/${recruitmment.image}`}
            alt="character"
            width={800}
            height={1080}
            className={cn(
              "h-auto w-full max-w-[360px]",
              recruitmment.type === RecruitmentInfoViewType.Left
                ? "-translate-x-10"
                : "mt-4 translate-x-12",
            )}
          />
        </div>
      ))}
    </div>
  );
};

export default MobileRecruitment;
