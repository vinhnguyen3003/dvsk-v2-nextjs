import Image from "next/image";
import { useAccount } from "wagmi";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import NftCharCarousel from "./NftCharCarousel";
import NftCharInfo from "./NftCharInfo";
import { Button } from "@/components/ui/Button";
import { useBoundActions } from "@/hooks/useBoundActions";
import { checkIsValidAuth } from "@/utils/auth";

const NftListChar = () => {
  const { setWalletConnectProps } = useBoundActions();
  const { address } = useAccount();

  const handleWalletConnect = () => {
    setWalletConnectProps({ isOpenModalConnectWallet: true });
  };

  if (!address || !checkIsValidAuth()) {
    return (
      <div className="flex flex-col items-center justify-center gap-8 pb-20">
        <p className="text-base font-semibold md:text-3xl">
          Vui lòng liên kết ví để xem số lượng NFT bạn đang sở hữu!
        </p>
        <Button
          onClick={handleWalletConnect}
          variant="primary"
          className="h-[46px] px-12"
        >
          Liên kết ví
        </Button>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center gap-8">
      <Image
        src={`${GET_STATIC_IMAGE_URL}/assets/images/nfts/banner-nft.png`}
        alt="character"
        width={1920}
        height={1080}
        className="absolute h-full w-full"
      />

      <NftCharCarousel />
      <NftCharInfo />
    </div>
  );
};

export default NftListChar;
