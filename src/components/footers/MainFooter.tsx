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
      className="bg-cover bg-center w-screen flex items-center mt-auto"
    >
      <div className="container grid grid-cols-2 py-10 px-6 lg:px-0 gap-6 md:grid-cols-4">
        <div className="flex justify-start w-full">
          <div className="lg:w-[180] lg:h-[180px] md:w-[140] md:h-[140px] w-[110] h-[110px]">
            <MainLogo />
          </div>
        </div>
        {FOOTER_MENU.map((box, index) => (
          <div
            key={box.name}
            className={cn(
              "flex flex-col md:gap-4 gap-2 md:items-center",
              index % 2 === 0 ? "items-end" : "items-start",
            )}
          >
            <h2 className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-[#E5BA54] to-[#F6DFA9] inline-block text-transparent bg-clip-text">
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
                    "text-white md:text-center text-base md:text-lg hover:text-[#D39400] transition-all",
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
