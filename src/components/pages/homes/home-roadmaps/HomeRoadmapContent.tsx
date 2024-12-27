"use client";

import HomeRoadmapContentItem from "./HomeRoadmapContentItem";

const HomeRoadmapContent = () => {
  const listQuarter = [
    {
      phase1:
        "05/01: Giới thiệu dòng game lịch sử Đại Việt Sử Ký - mang đậm khí thế anh hùng",
      phase2: "05/01: Game Đại Việt Sử Ký chính thức open beta.",
      phase3: "25/02: Tưng bừng ra mắt chính thức Đại Việt Sử Ký",
    },
    {
      phase1: "25/04: Ra mắt tính năng mở rộng nông trại.",
      phase2: "25/06: Chức năng giao tranh chính thức lộ diện.",
      phase3: "",
    },
    {
      phase1:
        "05/01: Giới thiệu dòng game lịch sử Đại Việt Sử Ký - mang đậm khí thế anh hùng",
      phase2: "25/06: Chức năng giao tranh chính thức lộ diện.",
      phase3: "25/02: Tưng bừng ra mắt chính thức Đại Việt Sử Ký",
    },
    {
      phase1:
        "05/01: Giới thiệu dòng game lịch sử Đại Việt Sử Ký - mang đậm khí thế anh hùng",
      phase2: "05/01: Game Đại Việt Sử Ký chính thức open beta.",
      phase3: "25/02: Tưng bừng ra mắt chính thức Đại Việt Sử Ký",
    },
  ];

  return (
    <div className="grid w-full grid-cols-2 items-center justify-center gap-4 md:gap-12 lg:grid-cols-4">
      {listQuarter.map((item, index) => {
        return (
          <HomeRoadmapContentItem key={index} item={item} indexItem={index} />
        );
      })}
    </div>
  );
};

export default HomeRoadmapContent;
