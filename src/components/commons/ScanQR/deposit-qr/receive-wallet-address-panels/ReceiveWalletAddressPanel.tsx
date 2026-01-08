"use client";

import React from "react";
import ReceiveWalletContent from "./ReceiveWalletContent";
import ReceiveWalletTool from "./ReceiveWalletTool";
import { cn } from "@/utils";

const ReceiveWalletAddressPanel = ({
  onConfirm,
  isLoading,
}: {
  onConfirm: () => void;
  isLoading?: boolean;
}) => {
  return (
    <div className={cn("flex flex-col gap-4", "bg-neutral900")}>
      <ReceiveWalletContent />
      <ReceiveWalletTool onConfirm={onConfirm} isLoading={isLoading} />
    </div>
  );
};

export default ReceiveWalletAddressPanel;
