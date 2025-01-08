"use client";

import TitleTag from "@/components/commons/TitleTag";
import NftListChar from "./nft-lists/NftListChar";
import SearchTool from "./nft-tools/SearchTool";
import StarFilterTool from "./nft-tools/StarFilterTool";

const NftMainContent = () => {
  return (
    <>
      <TitleTag>
        <span>NFTs</span>
      </TitleTag>

      <div className="container flex w-full flex-col gap-4 py-12 lg:flex-row lg:items-center lg:py-20">
        <SearchTool />
        <StarFilterTool />
      </div>
      <NftListChar />
    </>
  );
};

export default NftMainContent;
