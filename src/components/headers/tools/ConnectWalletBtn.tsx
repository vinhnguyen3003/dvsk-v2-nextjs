"use client";
import { Wallet } from "lucide-react";
import { useAccount } from "wagmi";

import { Button } from "@/components/ui/Button";
import { useBoundActions } from "@/hooks/useBoundActions";
import { formatTrxId } from "@/utils/format";

const ConnectWalletBtn = () => {
  const { setWalletConnectProps } = useBoundActions();
  const { address } = useAccount();

  const onOpenConnectWalletModal = () => {
    setWalletConnectProps({ isOpenModalConnectWallet: true });
  };

  return address ? (
    <div className="mb-8 mt-4 flex w-full flex-col items-center justify-center gap-4">
      <Button
        variant="primary"
        className="flex w-full items-center gap-2 font-semibold"
      >
        <Wallet size={20} />
        {address && formatTrxId(address, 11)}
        <span>
          <i className="icon-copy-icon" />
        </span>
      </Button>
    </div>
  ) : (
    <Button onClick={onOpenConnectWalletModal} variant="shadow" size="auto">
      Liên kết ví
    </Button>
  );
};

export default ConnectWalletBtn;
