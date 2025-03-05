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
      className="ml-auto w-fit sm:mx-auto md:w-full lg:px-4"
      onClick={handleOpenConnectWalletModal}
    >
      Liên kết ví
    </Button>
  );
};

export default ConnectWalletBtn;
