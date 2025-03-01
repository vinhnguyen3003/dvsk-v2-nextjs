import React from "react";
import { cn } from "@/utils";

const RecruitmentCenterText = () => {
  return (
    <div className="relative z-[2]">
      <div className={cn("flex flex-col gap-6", "hidden")}>
        <div className="h-[280px] overflow-hidden">
          <span
            className={cn(
              "inline-block translate-y-[280px] text-[240px] font-extrabold leading-none text-whiteBase transition-transform duration-500 ease-in-out",
            )}
          >
            Tuyển
          </span>
        </div>
        <div className="h-[280px] overflow-hidden">
          <span
            className={cn(
              "inline-block translate-y-[280px] text-[240px] font-extrabold leading-none text-whiteBase transition-transform duration-500 ease-in-out",
            )}
          >
            Tướng
          </span>
        </div>
      </div>
      <div className={cn("flex flex-col items-center gap-8", "")}>
        <div>
          <div className="h-[120px] overflow-hidden">
            <span
              className={cn(
                "inline-block translate-y-[0px] font-utmSpring text-[96px] leading-none text-whiteBase transition-transform duration-500 ease-in-out",
              )}
            >
              Xông Pha
            </span>
          </div>
          <div className="h-[120px] overflow-hidden">
            <span
              className={cn(
                "inline-block translate-y-[0px] font-utmSpring text-[96px] leading-none text-whiteBase transition-transform duration-500 ease-in-out",
              )}
            >
              Trận Mạc
            </span>
          </div>
        </div>
        <div
          className={cn(
            "max-w-[390px] text-4xl leading-snug text-whiteBase",
            "text-left",
          )}
        >
          Bạn sẽ trở thành vị tướng dũng cảm, dẫn dắt quân đội vào những trận
          chiến khốc liệt, mở rộng lãnh thổ, chiếm giữ các thành trì và thể hiện
          sức mạnh quân sự vượt trội để bảo vệ dân tộc.
        </div>
      </div>
    </div>
  );
};

export default RecruitmentCenterText;
