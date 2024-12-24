import React from "react";
import Link from "next/link";
import { FOOTER_MENU } from "@/constants/menu";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import MainLogo from "../brands/MainLogo";
import { cn } from "@/utils";

const MainFooter = () => {
  return (
    <div
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/footer-bg.png)`,
      }}
      className="mt-auto flex w-full items-center bg-cover bg-center"
    >
      <div className="container grid grid-cols-2 gap-6 px-6 py-10 md:grid-cols-4 lg:px-0">
        <div className="flex w-full justify-start">
          <div className="h-[110px] w-[110] md:h-[140px] md:w-[140] lg:h-[180px] lg:w-[180]">
            <MainLogo />
          </div>
        </div>
        {FOOTER_MENU.map((box, index) => (
          <div
            key={box.name}
            className={cn(
              "flex flex-col gap-2 md:items-center md:gap-4",
              index % 2 === 0 ? "items-end" : "items-start",
            )}
          >
            <h2 className="inline-block bg-gradient-to-r from-[#E5BA54] to-[#F6DFA9] bg-clip-text text-xl font-semibold text-transparent md:text-2xl">
              {box.label}
            </h2>
            <div
              className={cn(
                "flex flex-col md:items-center md:gap-2",
                index % 2 === 0 ? "items-end" : "items-start",
              )}
            >
              {box.content.map((item) => (
                <Link
                  href={item.link}
                  className={cn(
                    "text-base text-white transition-all hover:text-[#D39400] md:text-center md:text-lg",
                    index % 2 === 0 ? "text-right" : "text-left",
                  )}
                  key={item.name}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MainFooter;
