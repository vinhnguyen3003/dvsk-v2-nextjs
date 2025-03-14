"use client";
import Image from "next/image";
import React from "react";
import { useMediaQuery } from "react-responsive";
import { leftCouplet, rightCouplet } from "@/constants/coulpet";
import { utmThuPhapThienAn } from "@/constants/fonts";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const Couplet: React.FC = () => {
  const isVisible = useMediaQuery({ minWidth: 2249 });

  return (
    <>
      {isVisible && (
        <div className="pointer-events-none fixed inset-0 z-[-1]">
          <div className="fixed bottom-0 left-0 h-screen w-[calc(50%-960px)]">
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/couplet.png`}
              alt="Couplet Left"
              width={0}
              height={0}
              className="h-screen w-full object-fill object-bottom"
            />
            <div
              className={`${utmThuPhapThienAn.className} absolute inset-0 my-24 flex flex-col items-center justify-between text-[calc(24px+0.7vw)] leading-responsive text-[#F6DFA9]`}
            >
              {leftCouplet.map((word, index) => (
                <span key={index} className="text-center">
                  {word}
                  <br />
                </span>
              ))}
            </div>
          </div>

          {/* Couplet Right */}
          <div className="fixed bottom-0 left-[calc(50%+960px)] h-screen w-[calc(50%-960px)]">
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/couplet.png`}
              alt="Couplet Right"
              width={0}
              height={0}
              className="h-screen w-full object-fill object-bottom"
            />
            <div
              className={`${utmThuPhapThienAn.className} absolute inset-0 my-24 flex flex-col items-center justify-between text-[calc(24px+0.7vw)] leading-responsive text-[#F6DFA9]`}
            >
              {rightCouplet.map((word, index) => (
                <span key={index} className="text-center">
                  {word}
                  <br />
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Couplet;
