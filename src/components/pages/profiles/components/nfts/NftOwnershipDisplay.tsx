"use client";

import Image from "next/image";

import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import NftCharacterSlider from "./components/NftCharacterSlider";
import NftSearchInput from "./components/NftSearchInput";
import StarFilterControls from "./components/StarFilterControls";
import SmallTitleTextBox from "@/components/commons/SmallTitleTextBox";
import NftCharacterOverview from "./components/NftCharacterOverview";
import PhaseFilterControls from "./components/PhaseFilterControls";

const NftOwnershipDisplay = () => {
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
