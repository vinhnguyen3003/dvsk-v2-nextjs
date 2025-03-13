"use client";
import { utmThuPhapThienAn } from "@/constants/fonts";
import Image from "next/image";
import React, { useState, useEffect } from "react";
import { TableCell } from "../ui/Table";

const Couplet: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);

  // Dữ liệu cho hai vế của câu đối
  const leftCouplet = [
    "Nam",
    "quốc",
    "sơn",
    "hà",
    "Nam",
    "đế",
    "cư",
    "Tiệt",
    "nhiên",
    "định",
    "phận",
    "tại",
    "thiên",
    "thư",
  ];
  const rightCouplet = [
    "Như",
    "hà",
    "nghịch",
    "lỗ",
    "lai",
    "xâm",
    "phạm",
    "Nhữ",
    "đẳng",
    "hành",
    "khan",
    "thủ",
    "bại",
    "hư",
  ];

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
          {/* Vế trái */}
          <div className="fixed bottom-0 left-0 h-screen w-[calc(50%-960px)]">
            <Image
              src="/assets/caudoi-removebg-preview.png"
              alt="Couplet Left"
              width={0}
              height={0}
              className="h-screen w-full object-fill object-bottom"
            />
            <div
              className={`${utmThuPhapThienAn.className} absolute inset-0 flex flex-col items-center justify-center text-responsive font-bold leading-responsive text-[#F6DFA9]`}
            >
              <span>
                {leftCouplet.map((word, index) => (
                  <React.Fragment key={index}>
                    {word}
                    <br />
                  </React.Fragment>
                ))}
              </span>
            </div>
          </div>

          {/* Vế phải */}
          <div className="fixed bottom-0 left-[calc(50%+960px)] h-screen w-[calc(50%-960px)]">
            <Image
              src="/assets/caudoi-removebg-preview.png"
              alt="Couplet Right"
              width={0}
              height={0}
              className="h-screen w-full object-fill object-bottom"
            />
            <div
              className={`${utmThuPhapThienAn.className} absolute inset-0 flex flex-col items-center justify-center text-responsive font-bold leading-responsive text-[#F6DFA9]`}
            >
              <span>
                {rightCouplet.map((word, index) => (
                  <TableCell key={index}>
                    {word}
                    <br />
                  </TableCell>
                ))}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Couplet;
