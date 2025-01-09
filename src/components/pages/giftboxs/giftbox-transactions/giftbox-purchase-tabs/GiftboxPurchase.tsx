import React from "react";
import PurchaseInfo from "./PurchaseInfo";
import PurchaseBtn from "./PurchaseBtn";

const GiftboxPurchase = () => {
  return (
    <div className="mt-4 flex flex-col items-center gap-4">
      <PurchaseInfo />
      <PurchaseBtn />
    </div>
  );
};

export default GiftboxPurchase;
