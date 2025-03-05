import React from "react";
import { cn } from "@/utils";
import { useAppSelector } from "@/hooks/store";
import { RecruitmentInfoViewType } from "@/types/landingPage";

const RecruitmentCenterText = ({
  isIntersecting,
}: {
  isIntersecting: boolean;
}) => {
  const recruitmentInfoViewType = useAppSelector(
    (state) => state.landingPage.recruitmentInfoViewType,
  );

  const recruitmentData = [
    {
      type: RecruitmentInfoViewType.Left,
      data: [
        "Xông Pha",
        "Trận Mạc",
        "Bạn sẽ trở thành vị tướng dũng cảm, dẫn dắt quân đội vào những trận chiến khốc liệt, mở rộng lãnh thổ, chiếm giữ các thành trì và thể hiện sức mạnh quân sự vượt trội để bảo vệ dân tộc.",
      ],
    },
    {
      type: RecruitmentInfoViewType.Right,
      data: [
        "Xây Dựng",
        "Đất Nước",
        "Bạn sẽ hóa thân thành nhà lãnh đạo tài ba, quản lý tài nguyên một cách hiệu quả, phát triển các ngành công nghiệp, xây dựng công trình và phát triển kinh tế để xây dựng một đất nước thịnh vượng, vững mạnh.",
      ],
    },
  ];

  return (
    <div className="absolute left-0 top-0 z-[2] h-full w-full">
      <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col gap-6">
        <div className="h-[280px] overflow-hidden">
          <span
            className={cn(
              "inline-block translate-y-[280px] text-[240px] font-extrabold leading-none text-whiteBase transition-transform duration-500 ease-in-out",
              recruitmentInfoViewType === RecruitmentInfoViewType.None &&
                isIntersecting &&
                "translate-y-0 delay-500",
            )}
          >
            Tuyển
          </span>
        </div>
        <div className="h-[280px] overflow-hidden">
          <span
            className={cn(
              "inline-block translate-y-[280px] text-[240px] font-extrabold leading-none text-whiteBase transition-transform duration-500 ease-in-out",
              recruitmentInfoViewType === RecruitmentInfoViewType.None &&
                isIntersecting &&
                "translate-y-0 delay-500",
            )}
          >
            Tướng
          </span>
        </div>
      </div>
      {recruitmentData.map((recruitment) => (
        <div
          key={recruitment.type}
          className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-8"
        >
          <div>
            <div className="h-[120px] overflow-hidden">
              <span
                className={cn(
                  "inline-block translate-y-[120px] font-utmSpring text-[96px] leading-none text-whiteBase transition-transform duration-500 ease-in-out",
                  recruitment.type === recruitmentInfoViewType &&
                    "translate-y-0 delay-500",
                )}
              >
                {recruitment.data[0]}
              </span>
            </div>
            <div className="h-[120px] overflow-hidden">
              <span
                className={cn(
                  "inline-block translate-y-[120px] font-utmSpring text-[96px] leading-none text-whiteBase transition-transform duration-500 ease-in-out",
                  recruitment.type === recruitmentInfoViewType &&
                    "translate-y-0 delay-500",
                )}
              >
                {recruitment.data[1]}
              </span>
            </div>
          </div>
          <div
            className={cn(
              "max-w-[390px] text-4xl leading-snug text-whiteBase opacity-0 transition-opacity duration-500 ease-in-out",
              recruitment.type === recruitmentInfoViewType &&
                "opacity-100 delay-500",
              recruitment.type === RecruitmentInfoViewType.Left
                ? "text-left"
                : "text-right",
            )}
          >
            {recruitment.data[2]}
          </div>
        </div>
      ))}
    </div>
  );
};

export default RecruitmentCenterText;
