import React, { Fragment, useMemo } from "react";
import { IStoreCardItem, PackageName } from "@/types/store";
import ItemCard from "./ItemCard";
import ItemChest from "./ItemChest";
import { useAppSelector } from "@/hooks/store";
import LoadingTable from "@/components/commons/LoadingTable";
import { LUCKY_CHEST_MAX_AMOUNT, LUCKY_CHEST_PRICE } from "@/constants/store";
import LuckyChest from "./LuckyChest";

// const chestData = [
//   {
//     itemName: PackageName.Chest,
//     name: "chest",
//     label: "Rương vật phẩm",
//     price: ITEM_CHEST_PRICE,
//     description:
//       "Mở rương để nhận phần thưởng ngẫu nhiên, bao gồm ruby, VPC và NFTs",
//     image: "chest-1.png",
//     imageBg: "chest-bg.png",
//     imageGradientClassName: "from-[#F6DFA980] to-[#D39400]",
//   },
// ] as Array<IStoreCardItem>;

const packageDescriptions = {
  [PackageName.MerchantCard as string]: {
    label: "Thẻ thương nhân",
    description: "Nhận 200 Ruby một lần duy nhất, ngẫu nhiên trong nhiều ngày.",
  },
  [PackageName.MilitaryCard as string]: {
    label: "Thẻ quân hưởng",
    description:
      "Mua thẻ để nhận ruby, hạn mức tối đa 700, tùy theo NFT bạn có.",
  },
};

const StoreItemList = () => {
  const packageList = useAppSelector((state) => state.store.packageList);
  const luckyChestList = useAppSelector((state) => state.store.luckyChestList);
  const fetchPackageListLoading = useAppSelector(
    (state) => state.store.fetchPackageListLoading,
  );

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
          itemName: item.name,
          ...packageDescriptions[item.name],
        };
      }) || []
    );
  }, [packageList]);

  const luckyChestData: IStoreCardItem[] = useMemo(() => {
    return (
      luckyChestList?.map((item) => {
        return {
          itemName: PackageName.LuckyChest,
          name: item.name,
          amount: item.amount,
          price: item.price,
          image: "lucky-chest.png",
          imageBg: "lucky-chest-bg.png",
          imageGradientClassName: "from-[#D9DFE0B2] to-[#566668]",
          description: `Mua rương giá ${LUCKY_CHEST_PRICE} Ruby để nhận phần thưởng may mắn. Mỗi người tối đa ${LUCKY_CHEST_MAX_AMOUNT} hộp.`,
          label: "Rương may mắn",
          id: item.id,
        };
      }) || []
    );
  }, [luckyChestList]);

  const storeData: IStoreCardItem[] = useMemo(() => {
    return packageData.length ? [...packageData, ...luckyChestData] : [];
  }, [packageData, luckyChestData]);

  const renderStoreItem = (item: IStoreCardItem) => {
    switch (item.itemName) {
      case PackageName.MerchantCard:
      case PackageName.MilitaryCard:
        return <ItemCard {...item} />;

      case PackageName.Chest:
        return <ItemChest {...item} />;

      case PackageName.LuckyChest:
        return <LuckyChest {...item} />;

      default:
        return null;
    }
  };

  if (fetchPackageListLoading) {
    return (
      <div className="my-32 flex h-[100px] w-full items-center justify-center">
        <LoadingTable />
      </div>
    );
  }

  return (
    <div className="grid w-full grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-8 2xl:grid-cols-4">
      {storeData.map((card, index) => (
        <Fragment key={index}>{renderStoreItem(card)}</Fragment>
      ))}
    </div>
  );
};

export default StoreItemList;
