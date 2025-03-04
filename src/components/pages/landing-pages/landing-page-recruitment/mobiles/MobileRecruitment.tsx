import React from "react";
import { RecruitmentInfoViewType } from "@/types/landingPage";
import MobileRecruitmentItem from "./MobileRecruitmentItem";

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
    <>
      {recruitmentData.map((recruitmment) => (
        <MobileRecruitmentItem
          key={recruitmment.type}
          recruitment={recruitmment}
        />
      ))}
    </>
  );
};

export default MobileRecruitment;
