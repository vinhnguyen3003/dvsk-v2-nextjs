import React from "react";
import PurchaseInfo from "./PurchaseInfo";
import PurchaseBtn from "./PurchaseBtn";

const GiftboxPurchase = () => {
  return (
    <div className="mt-2 flex h-full flex-col items-center justify-center gap-4">
      <PurchaseInfo />
      <PurchaseBtn />
    </div>
  );
};

export default GiftboxPurchase;
