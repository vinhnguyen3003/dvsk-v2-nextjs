"use client";

import React from "react";
import { Button } from "@/components/ui/Button";

const ConnectWalletBtn = () => {
  return (
    <Button
      variant="outline"
      size="auto"
      className="mx-auto w-full md:w-fit md:min-w-[180px]"
    >
      Liên kết ví
    </Button>
  );
};

export default ConnectWalletBtn;
