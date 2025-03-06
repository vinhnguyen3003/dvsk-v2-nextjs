"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { useBoundActions } from "@/hooks/useBoundActions";
import { cn } from "@/utils";

const ConnectWalletBtn = ({ className }: { className?: string }) => {
  const { setWalletConnectProps } = useBoundActions();

  const handleOpenConnectWalletModal = () => {
    setWalletConnectProps({ isOpenModalConnectWallet: true });
  };

  return (
    <Button
      variant="outline"
      size="auto"
      className={cn("mx-auto w-full md:w-fit md:min-w-[180px]", className)}
      onClick={handleOpenConnectWalletModal}
    >
      Liên kết ví
    </Button>
  );
};

export default ConnectWalletBtn;
