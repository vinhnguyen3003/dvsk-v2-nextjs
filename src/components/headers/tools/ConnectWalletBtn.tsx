"use client";
import { Wallet } from "lucide-react";
import { useAccount } from "wagmi";

import { Button } from "@/components/ui/Button";
import { useBoundActions } from "@/hooks/useBoundActions";
import { formatTrxId } from "@/utils/format";

const ConnectWalletBtn = () => {
  const { setWalletConnectProps } = useBoundActions();
  const { address } = useAccount();

  const handleOpenConnectWalletModal = () => {
    setWalletConnectProps({ isOpenModalConnectWallet: true });
  };

  const handleOpenModalWalletTools = () => {
    setWalletConnectProps({ isOpenModalWalletTools: true });
  };

  return address ? (
    <div className="flex w-full flex-col items-center justify-center gap-4">
      <Button
        onClick={handleOpenModalWalletTools}
        variant="primary"
        className="flex w-full items-center gap-2 font-semibold"
      >
        <Wallet size={20} />
        {address && formatTrxId(address, 6)}
        <span>
          <i className="icon-copy-icon" />
        </span>
      </Button>
    </div>
  ) : (
    <Button onClick={handleOpenConnectWalletModal} variant="shadow" size="auto">
      Liên kết ví
    </Button>
  );
};

export default ConnectWalletBtn;
