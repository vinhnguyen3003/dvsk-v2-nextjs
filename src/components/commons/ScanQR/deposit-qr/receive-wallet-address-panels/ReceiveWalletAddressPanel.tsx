"use client";

import React from "react";
import ReceiveWalletContent from "./ReceiveWalletContent";
import ReceiveWalletTool from "./ReceiveWalletTool";
import { cn } from "@/utils";

const ReceiveWalletAddressPanel = () => {
  return (
    <div className={cn("flex flex-col gap-4", "bg-neutral900 p-6")}>
      <ReceiveWalletContent />
      <ReceiveWalletTool />
    </div>
  );
};

export default ReceiveWalletAddressPanel;
