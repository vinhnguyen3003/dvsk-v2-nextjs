"use client";

import Image from "next/image";
import { useAccount } from "wagmi";

import { Button } from "@/components/ui/Button";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { useBoundActions } from "@/hooks/useBoundActions";
import NftCharacterSlider from "./components/NftCharacterSlider";
import NftSearchInput from "./components/NftSearchInput";
import StarFilterControls from "./components/StarFilterControls";
import SmallTitleTextBox from "@/components/commons/SmallTitleTextBox";
import NftCharacterOverview from "./components/NftCharacterOverview";
import { useAppSelector } from "@/hooks/store";
import PhaseFilterControls from "./components/PhaseFilterControls";

const NftOwnershipDisplay = () => {
  const { setWalletConnectProps } = useBoundActions();
  const { address } = useAccount();
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleWalletConnect = () => {
    setWalletConnectProps({ isOpenModalConnectWallet: true });
  };

  if (!address || !isConnectedWallet) {
    return (
      <div className="flex flex-col items-center justify-center gap-8 pb-20 pt-8">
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
    <section className="relative mt-6 flex h-full w-full flex-col items-center justify-center rounded-lg border-2 border-solid border-[#A2AFB1]">
      <div className="absolute z-[2] h-full w-full overflow-hidden rounded-lg">
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/nfts/banner-nft.png`}
          alt="character"
          fill
          className="object-fill"
        />
      </div>
      <div className="z-20 flex w-full flex-col items-center justify-center gap-6 px-4 pt-6 lg:gap-10">
        <SmallTitleTextBox>
          <h3 className="profile-text-color z-10 text-sm font-bold sm:text-lg md:text-xl lg:text-[32px]">
            NFTs CỦA TÔI
          </h3>
        </SmallTitleTextBox>
        <NftSearchInput />
        <div className="flex flex-col gap-4 md:flex-row lg:gap-10">
          <StarFilterControls />
          <PhaseFilterControls />
        </div>
      </div>

      <NftCharacterSlider />
      <NftCharacterOverview />
    </section>
  );
};

export default NftOwnershipDisplay;
