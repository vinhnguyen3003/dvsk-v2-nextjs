"use client";

import React, { useMemo } from "react";
import { Loader2 } from "lucide-react";
import { useAccount } from "wagmi";
import TitleTag from "@/components/commons/TitleTag";
import StoreItemList from "./store-item-lists/StoreItemList";
import { IStoreCardItem, PackageName } from "@/types/store";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";
import StoreStatistic from "./features/StoreStatistic";

const chestData = [
  {
    isChestCard: true,
    name: "chest",
    label: "Rương vật phẩm",
    price: 200,
    description:
      "Mở rương để nhận phần thưởng ngẫu nhiên, bao gồm ruby, VPC và NFTs",
    image: "chest-1.png",
    imageBg: "chest-bg.png",
    imageGradientClassName: "from-[#F6DFA980] to-[#D39400]",
  },
] as Array<IStoreCardItem>;

const packageDescriptions = {
  [PackageName.MerchantCard as string]: {
    label: "Thẻ thương nhân",
    description: "Nhận 200 Ruby một lần duy nhất,ngẫu nhiên trong nhiều ngày.",
  },
  [PackageName.MilitaryCard as string]: {
    label: "Thẻ quân hưởng",
    description:
      "Mua thẻ để nhận ruby, hạn mức tối đa 700, tùy theo NFT bạn có.",
  },
};

const Store = () => {
  const packageList = useAppSelector((state) => state.store.packageList);
  const fetchPackageListLoading = useAppSelector(
    (state) => state.store.fetchPackageListLoading,
  );
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );
  const { address } = useAccount();

  const packageData: IStoreCardItem[] = useMemo(() => {
    return (
      packageList?.map((item) => {
        return {
          name: item.name,
          price: item.price,
          image:
            item.name === PackageName.MilitaryCard
              ? "army-card.png"
              : "trader-card.png",
          imageBg:
            item.name === PackageName.MilitaryCard
              ? "army-card-bg.png"
              : "trader-card-bg.png",
          imageGradientClassName:
            item.name === PackageName.MilitaryCard
              ? "from-[#6B7F8280] to-[#15191A]"
              : "from-[#6B0E0180] to-[#150300]",
          isTraderCard: item.name === PackageName.MerchantCard,
          ...packageDescriptions[item.name],
        };
      }) || []
    );
  }, [packageList]);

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
          {fetchPackageListLoading ? (
            <div className="flex h-[100px] w-full items-center justify-center">
              <Loader2
                className="h-8 w-8 animate-spin sm:h-14 sm:w-14"
                color="#6B0E01"
              />
            </div>
          ) : (
            <StoreItemList
              data={packageData.length ? [...packageData, ...chestData] : []}
            />
          )}
        </div>
      ) : (
        <FeatureUnclockBox title="Liên kết ví để mở khóa cửa hàng" />
      )}
    </div>
  );
};

export default Store;
