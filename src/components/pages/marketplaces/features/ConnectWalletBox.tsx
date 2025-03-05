import React from "react";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import ConnectWalletBtn from "./ConnectWalletBtn";

const ConnectWalletBox = () => {
  return (
    <div
      className="relative flex h-[190px] w-[320px] flex-col items-center justify-center gap-6 overflow-hidden rounded-lg bg-cover bg-center bg-no-repeat sm:h-[160px] sm:w-[500px]"
      style={{
        backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/marketplace/connect-wallet-box-bg.png)`,
      }}
    >
      <div className="absolute left-0 top-0 z-[1] h-full w-full bg-gradient-to-t from-[#6B0E0133] to-[#C35242]" />
      <div className="relative z-[2] max-w-[230px] text-center text-xl font-bold text-whiteBase sm:max-w-none">
        Liên kết ví để mở khoá các tính năng nhận quà
      </div>
      <ConnectWalletBtn className="relative z-[2] w-fit bg-[#F6E8E0]" />
    </div>
  );
};

export default ConnectWalletBox;
