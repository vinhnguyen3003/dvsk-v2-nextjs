"use client";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import { leftCouplet, rightCouplet } from "@/constants/coulpet";
import { utmThuPhapThienAn } from "@/constants/fonts";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";

const Couplet: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsVisible(window.innerWidth > 2048);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);

    return () => {
      window.removeEventListener("resize", checkScreenSize);
    };
  }, []);

  return (
    <>
      {isVisible && (
        <div className="pointer-events-none fixed inset-0 z-[-1]">
          <div className="fixed bottom-0 left-0 h-screen w-[calc(50%-960px)]">
            <Image
              src="/assets/caudoi-removebg-preview.png"
              alt="Couplet Left"
              width={0}
              height={0}
              className="h-screen w-full object-fill object-bottom"
            />
            <div
              className={`${utmThuPhapThienAn.className} absolute inset-0 my-20 flex flex-col items-center justify-between text-responsive font-bold leading-responsive text-[#F6DFA9]`}
            >
              {leftCouplet.map((word, index) => (
                <React.Fragment key={index}>
                  <span className="text-center">
                    {word}
                    <br />
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="fixed bottom-0 left-[calc(50%+960px)] h-screen w-[calc(50%-960px)]">
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/ruby.png`}
              alt="Couplet Right"
              width={0}
              height={0}
              className="h-screen w-full object-fill object-bottom"
            />
            <div
              className={`${utmThuPhapThienAn.className} absolute inset-0 my-20 flex flex-col items-center justify-between text-responsive font-bold leading-responsive text-[#F6DFA9]`}
            >
              {rightCouplet.map((word, index) => (
                <React.Fragment key={index}>
                  <span className="text-center">
                    {word}
                    <br />
                  </span>
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Couplet;
