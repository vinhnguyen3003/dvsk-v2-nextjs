import BackToButton from "@/components/commons/BackToButton";
import { DepositQR } from "@/components/commons/ScanQR/deposit-qr/DepositQR";
import ReceiveWalletAddressPanel from "@/components/commons/ScanQR/deposit-qr/receive-wallet-address-panels/ReceiveWalletAddressPanel";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { cn } from "@/utils";
import Image from "next/image";

const DepositPage = () => {
  return (
    <div className="relative">
      <div
        style={{
          backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/characters/character-info-desktop-bg.png)`,
        }}
        className="relative hidden min-h-[60vh] w-full overflow-hidden bg-cover bg-center bg-no-repeat px-6 lg:block lg:h-[calc(100vh-84px)] lg:max-h-[1080px]"
      >
        <BackToButton className="relative top-0 mt-20 translate-y-0 pl-4 pt-4" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FEFEFCE5] to-[#F4F4EDE5]" />
        <div className="absolute bottom-0 left-0 z-[3] h-1/2 w-full bg-gradient-to-b from-transparent to-[#F4F4ED] lg:h-1/4" />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/models/3D/ngo-luc.png`}
          alt="divider"
          width={1500}
          height={2000}
          className="absolute left-0 top-[20%] h-auto w-full scale-[160%] object-fill lg:right-0 lg:top-[30%] lg:h-[100vh] lg:w-auto lg:scale-[180%] min-[1920px]:-right-[5%] min-[1920px]:scale-[140%]"
        />
      </div>
      <div className="lg::items-center relative right-0 top-0 z-10 mt-[-2px] flex h-auto w-full flex-col items-start justify-start gap-6 bg-[#F4F4ED] pb-10 pt-10 lg:absolute lg:top-[52px] lg:mt-0 lg:h-[calc(100vh-103px)] lg:max-h-[1080px] lg:w-2/3 lg:gap-2 lg:overflow-y-auto lg:bg-transparent lg:pt-0 xl:w-1/2 min-[1920px]:justify-center">
        <BackToButton
          label="Trở về"
          className={cn("flex lg:hidden", "relative px-4", "translate-y-0")}
          classNameLabel="!inline-block text-sm"
          classNameIcon="h-6 w-6"
        />

        <div className="flex w-full flex-col items-center">
          <div className="max-w-[500px] px-4 lg:px-0">
            <ReceiveWalletAddressPanel />

            {/* <DepositQR /> */}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DepositPage;
