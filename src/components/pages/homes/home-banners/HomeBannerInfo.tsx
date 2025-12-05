"use client";

import Image from "next/image";
import { useMediaQuery } from "react-responsive";
import { useRouter } from "next/navigation";

import { GET_STATIC_IMAGE_URL, MEDIA_QUERY } from "@/constants/commons";
import useCheckHydrationMismatch from "@/hooks/useCheckHydrationMismatch";
import HomeBannerDownloadGame from "./HomeBannerDownloadGame";
import { cn } from "@/utils";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

const HomeBannerInfo = () => {
  const { push } = useRouter();
  const [mounted] = useCheckHydrationMismatch();

  const isTablet = useMediaQuery({
    query: `(min-width: ${MEDIA_QUERY.TABLET}px)`,
  });

  if (!mounted) return;

  const handleRedirectPage = (url: string) => {
    push(url);
  };

  return (
    <div className="absolute bottom-32 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center justify-center">
      <div
        className={cn(
          "mb-7",
          "bg-white",
          "rounded-lg border border-solid border-[#BF0D0D]",
          "h-full w-full",
        )}
      >
        <div className="flex h-full items-center">
          <Input
            name="email"
            // value={email}
            onChange={(e) => console.log(e.target.value)}
            placeholder="Nhập email"
            className={cn("border-none bg-white", "max-h-[40px]")}
          />
          <Button
            className={cn(
              "h-full w-full rounded-lg px-6 text-base font-semibold",
              "rounded-none bg-[#BF0D0D]",
              "max-h-[40px] max-w-[120px]",
              "rounded-br-md rounded-tr-md",
            )}
          >
            <p className={cn("text-base font-normal text-white")}>Gửi</p>
          </Button>
        </div>
      </div>

      <p className="mb-8 inline-block w-full bg-gradient-to-r from-white to-[#EAC33A] bg-clip-text text-center text-xl italic text-transparent md:mb-6 md:max-w-[531px] md:text-2xl">
        Nền tảng NFT khơi dậy niềm tự hào lịch sử hào hùng dân tộc
      </p>

      <div className="relative flex items-center justify-center md:w-full">
        <Image
          alt="flag"
          src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${isTablet ? "flag-connect-wallet.svg" : "flag-connect-wallet-mobile.png"}`}
          width={531}
          height={192}
          className="h-[80px] w-[224px] md:h-full md:w-full"
        />
        <div className="absolute grid h-full w-full grid-cols-2 p-2 md:grid-cols-4 md:gap-2 md:p-6">
          <div
            onClick={() => handleRedirectPage("/giftbox")}
            className="relative flex cursor-pointer items-center justify-center drop-shadow-[0_0_5px_#FFFFFF66]"
          >
            <Image
              alt="box-sign-up"
              src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${isTablet ? "box-sign-up.png" : "box-sign-up-mobile.png"}`}
              width={80}
              height={56}
              className="h-[56px] w-20 md:h-full md:w-full"
            />
            <p className="absolute bg-gradient-to-b from-[#FFF2D3] to-[#D39400] bg-clip-text text-center text-xs font-bold text-transparent md:text-2xl">
              Đổi hộp quà
            </p>
          </div>

          <div className="hidden h-full cursor-pointer flex-col justify-between gap-1 md:flex">
            <HomeBannerDownloadGame app="Appstore" imageUrl="apple" />
            <HomeBannerDownloadGame app="CHPlay" imageUrl="chplay" />
          </div>

          <div className="hidden h-full cursor-pointer flex-col justify-between gap-1 md:flex">
            <HomeBannerDownloadGame app="Window" imageUrl="chplay" />
            <HomeBannerDownloadGame app="APK" imageUrl="apk" />
          </div>

          <div
            onClick={() => handleRedirectPage("/plotline")}
            className="relative flex cursor-pointer items-center justify-center drop-shadow-[0_0_5px_#FFFFFF66]"
          >
            <Image
              alt="box-link-wallet"
              src={`${GET_STATIC_IMAGE_URL}/assets/images/home/${isTablet ? "box-link-wallet.png" : "box-link-wallet-mobile.png"}`}
              width={80}
              height={56}
              className="h-[56px] w-20 md:h-full md:w-full"
            />
            <p className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-b from-[#F0F8F3] to-[#C3E2CE] bg-clip-text text-center text-xs font-bold text-transparent md:text-2xl">
              Cốt truyện
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomeBannerInfo;
