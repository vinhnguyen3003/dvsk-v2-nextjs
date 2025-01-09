"use client";

import React from "react";
import { Button } from "@/components/ui/Button";
import { useBoundActions } from "@/hooks/useBoundActions";

const ConnectWalletBtn = () => {
  const { setWalletConnectProps } = useBoundActions();

  const handleOpenConnectWalletModal = () => {
    setWalletConnectProps({ isOpenModalConnectWallet: true });
  };

  return (
    <Button
      variant="outline"
      size="auto"
      className="mx-auto w-full md:w-fit md:min-w-[180px]"
      onClick={handleOpenConnectWalletModal}
    >
      Liên kết ví
    </Button>
  );
};

export default ConnectWalletBtn;
