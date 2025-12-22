"use client";

import { useAccount } from "wagmi";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";
import TitleTag from "@/components/commons/TitleTag";
import { useAppSelector } from "@/hooks/store";
import StoreStatistic from "./features/StoreStatistic";
import StoreItemList from "./store-item-lists/StoreItemList";

const Store = () => {
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );
  const { address } = useAccount();

  return (
    <div className="relative px-4 py-10 md:px-6 md:py-24">
      <div className="mb-10 flex justify-center lg:mb-16">
        <TitleTag>
          <span className="uppercase">Cửa hàng</span>
        </TitleTag>
      </div>
      {address && isConnectedWallet ? (
        <div className="z-0 mt-6 flex h-full w-full flex-col gap-4 lg:container lg:mt-16 lg:gap-8">
          <StoreStatistic />
          <StoreItemList />
        </div>
      ) : (
        <FeatureUnclockBox title="Liên kết ví để mở khóa cửa hàng" />
      )}
    </div>
  );
};

export default Store;
