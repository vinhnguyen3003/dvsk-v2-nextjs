"use client";

import Image from "next/image";
import { useMediaQuery } from "react-responsive";

import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";

const HomeRoutesContent = () => {
  const [mounted] = useCheckHydrationMismatch();

  const isTablet = useMediaQuery({
    query: `(max-width: ${MEDIA_QUERY.DESKTOP_LAPTOP}px)`,
  });

  if (!mounted) return;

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
          <div
            key={index}
            style={{
              marginTop: isTablet ? "0" : `${150 - 50 * index}px`,
            }}
            className="relative h-full pb-4"
          >
            <div className="flex h-full flex-col items-start gap-6 rounded-2xl bg-gradient-to-b from-[#A63B2C] to-[#6B0E01] px-4 py-12 text-sm font-medium text-whiteBase md:gap-10 md:px-6 md:py-16 md:text-2xl">
              <p>{item.phase1}</p>
              <p>{item.phase2}</p>
              <p>{item.phase3}</p>
            </div>

            <div className="absolute left-1/2 top-0 translate-x-[-50%] translate-y-[-50%]">
              <div className="relative">
                <Image
                  alt="quarter-tag"
                  src={`${GET_STATIC_IMAGE_URL}/assets/images/home/quarter-tag.png`}
                  width={500}
                  height={500}
                  className="h-[37px] w-[90px] md:h-[48px] md:w-[131px]"
                />
                <p className="absolute left-1/2 top-1/2 translate-x-[-50%] translate-y-[-50%] whitespace-nowrap text-base font-bold italic text-[#7F5900] md:text-2xl">
                  Quý {index + 1}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default HomeRoutesContent;
