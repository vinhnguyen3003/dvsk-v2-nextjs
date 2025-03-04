import React from "react";

import { Button } from "@/components/ui/Button";
import { useBoundActions } from "@/hooks/useBoundActions";

const ConnectWalletButton = () => {
  const { setWalletConnectProps } = useBoundActions();

  const handleOpenConnectWalletModal = () => {
    setWalletConnectProps({ isOpenModalConnectWallet: true });
  };

  return (
    <Button
      onClick={handleOpenConnectWalletModal}
      variant="primary"
      size="auto"
    >
      Liên kết ví
    </Button>
  );
};

export default ConnectWalletButton;
