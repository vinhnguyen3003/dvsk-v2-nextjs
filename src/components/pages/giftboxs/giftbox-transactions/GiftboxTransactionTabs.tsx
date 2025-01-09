"use client";

import React from "react";
import { useAccount } from "wagmi";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/Tabs";
import GiftboxPurchase from "./giftbox-purchase-tabs/GiftboxPurchase";
import TransactionConfirmation from "./transaction-confirmation-tabs/TransactionConfirmation";
import { GiftboxTransactionType } from "@/types/giftbox";

const GiftboxTransactionTabs = () => {
  const { address } = useAccount();

  const tabData = [
    {
      name: GiftboxTransactionType.Purchase,
      triggerLabel: "Mua hộp quà",
      childContent: <GiftboxPurchase />,
    },
    {
      name: GiftboxTransactionType.Confirmation,
      triggerLabel: "Xác minh giao dịch",
      childContent: <TransactionConfirmation />,
    },
  ];

  if (!address) return;

  return (
    <Tabs className="w-full" defaultValue={GiftboxTransactionType.Purchase}>
      <TabsList className="w-full justify-start overflow-y-hidden border-none pb-2">
        {tabData.map((tab) => (
          <TabsTrigger
            value={tab.name}
            key={tab.name}
            className="flex-1 rounded-none border-b-2 border-solid text-lg font-bold text-[#879799] data-[state=active]:border-[#C35242] data-[state=active]:text-[#C35242] data-[state=active]:shadow-none"
          >
            {tab.triggerLabel}
          </TabsTrigger>
        ))}
      </TabsList>
      {tabData.map((tab) => (
        <TabsContent value={tab.name} key={tab.name} className="h-56 px-4">
          {tab.childContent}
        </TabsContent>
      ))}
    </Tabs>
  );
};

export default GiftboxTransactionTabs;
