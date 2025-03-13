"use client";

import React, { useMemo } from "react";
import { Loader2 } from "lucide-react";
import { useAccount } from "wagmi";
import Link from "next/link";
import TitleTag from "@/components/commons/TitleTag";
import StoreItemList from "./store-item-lists/StoreItemList";
import { IStoreCardItem, PackageName } from "@/types/store";
import { useAppSelector } from "@/hooks/store";
import FeatureUnclockBox from "@/components/commons/FeatureUnclockBox";

const chestData = [
  {
    isChestCard: true,
    name: "chest",
    label: "Rương 1",
    price: 100,
    description:
      "Mở rương để nhận phần thưởng ngẫu nhiên, bao gồm ruby, VPC và NFTs",
    image: "chest-1.png",
  },
  {
    isChestCard: true,
    name: "chest",
    label: "Rương 2",
    price: 100,
    description:
      "Mở rương để nhận phần thưởng ngẫu nhiên, bao gồm ruby, VPC và NFTs",
    image: "chest-2.png",
  },
  {
    isChestCard: true,
    name: "chest",
    label: "Rương 3",
    price: 100,
    description:
      "Mở rương để nhận phần thưởng ngẫu nhiên, bao gồm ruby, VPC và NFTs",
    image: "chest-3.png",
  },
  {
    isChestCard: true,
    name: "chest",
    label: "Rương 4",
    price: 100,
    description:
      "Mở rương để nhận phần thưởng ngẫu nhiên, bao gồm ruby, VPC và NFTs",
    image: "chest-4.png",
  },
] as Array<IStoreCardItem>;

const packageDescriptions = {
  [PackageName.MerchantCard as string]: {
    label: "Thẻ thương nhân",
    description:
      "Khi nhận thẻ bài thương nhân, thành viên sẽ mở túi và gặp NPC chúc phúc, nhận 200 RUBY một lần duy nhất. Quyền lợi này sẽ được nhận ngẫu nhiên trong nhiều ngày.",
  },
  [PackageName.MilitaryCard as string]: {
    label: "Thẻ quân hưởng",
    description:
      "Hãy mua thẻ để tiếp tục nhận ruby với hạn mức lên tới 700 ruby, tùy theo số lượng NFT bạn có.",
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
          imageGradientClassName:
            item.name === PackageName.MilitaryCard
              ? "bg-gradient-to-b from-[#E6949A33] via-[#E6949A33] to-[#771017]"
              : "bg-gradient-to-b from-[#88251700] via-[#88251700] to-[#2B0600]",
          isTraderCard: item.name === PackageName.MerchantCard,
          ...packageDescriptions[item.name],
        };
      }) || []
    );
  }, [packageList]);

  return (
    <div className="relative px-4 py-10 md:px-6 md:py-24">
      <div className="flex justify-center">
        <TitleTag>
          <span className="uppercase">Cửa hàng</span>
        </TitleTag>
      </div>
      {address && isConnectedWallet ? (
        <div className="z-0 mt-6 flex h-full w-full flex-col gap-4 lg:container lg:mt-16 lg:gap-6">
          <Link
            href="/store/history"
            className="ml-auto text-base font-bold text-[#6B0E01] underline underline-offset-2 hover:opacity-80 lg:text-2xl"
          >
            Xem lịch sử mua
          </Link>
          {fetchPackageListLoading ? (
            <div className="flex h-[100px] w-full items-center justify-center">
              <Loader2
                className="h-8 w-8 animate-spin sm:h-14 sm:w-14"
                color="#6B0E01"
              />
            </div>
          ) : (
            <StoreItemList data={packageData} />
          )}
          <StoreItemList data={chestData} />
        </div>
      ) : (
        <FeatureUnclockBox title="Liên kết ví để mở khóa cửa hàng" />
      )}
    </div>
  );
};

export default Store;
