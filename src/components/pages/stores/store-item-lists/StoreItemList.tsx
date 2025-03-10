import React from "react";
import StoreItem from "./StoreItem";
import { IStoreCardItem } from "@/types/store";

const StoreItemList = ({ data }: { data: Array<IStoreCardItem> }) => {
  if (!data.length) return;

  return (
    <div className="grid w-full grid-cols-2 gap-4 lg:grid-cols-3 lg:gap-8 2xl:grid-cols-4">
      {data.map((card, index) => (
        <StoreItem key={index} {...card} />
      ))}
    </div>
  );
};

export default StoreItemList;
