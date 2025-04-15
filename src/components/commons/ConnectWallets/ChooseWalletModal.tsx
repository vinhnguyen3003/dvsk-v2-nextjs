"use client";

import Image from "next/image";
import { useEffect } from "react";
import { useAccount, useSwitchChain } from "wagmi";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/Dialog";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import { CHAIN_ID, E_CONNECTOR_DISPLAY_NAMES } from "@/constants/web3";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { useDisconnectWallet } from "@/hooks/useDisconnectWallet";
import ConnectWalletModalContent from "./ConnectWalletModalContent";

const ChooseWalletModal = () => {
  const { setWalletConnectProps } = useBoundActions();
  const isOpenModalConnectWallet = useAppSelector(
    (state) => state.walletConnect.isOpenModalConnectWallet,
  );
  const isShowSignAndConnect = useAppSelector(
    (state) => state.walletConnect.isShowSignAndConnect,
  );
  const { chain, address } = useAccount();
  const { switchChain } = useSwitchChain();
  const handleDisconnect = useDisconnectWallet();

  const handleToggleModal = (open: boolean) => {
    if (isShowSignAndConnect && !open) {
      handleDisconnect();
      return;
    }
    setWalletConnectProps({
      isOpenModalConnectWallet: open,
      isShowSignAndConnect: false,
      walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
    });
  };

  const handleSwitchChain = async () => {
    if (chain?.id !== CHAIN_ID) {
      switchChain({
        chainId: CHAIN_ID,
      });
    }
  };

  useEffect(() => {
    if (!address) return;
    handleSwitchChain();
  }, [address]);

  return (
    <Dialog open={isOpenModalConnectWallet} onOpenChange={handleToggleModal}>
      <DialogTitle />
      <DialogContent aria-describedby={undefined} className="w-fit p-0">
        <div className="relative flex h-[340px] w-[320px] flex-col items-center justify-between overflow-hidden rounded-lg p-6 sm:h-[330px] sm:w-[350px]">
          <div className="h-[100px] w-[100px] sm:h-[140px] sm:w-[140px]">
            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/logo.png`}
              alt="logo"
              width={100}
              height={24}
              className="relative z-20 h-full w-auto"
            />
          </div>
          <div className="mb-2 w-full text-left text-3xl font-bold">
            Liên kết ví
          </div>
          <ConnectWalletModalContent />
          <Image
            src={`${GET_STATIC_IMAGE_URL}/assets/images/modal-bg.png`}
            alt="background"
            width={400}
            height={400}
            className="absolute inset-0 z-[-1] h-full w-full object-fill object-center"
          />
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ChooseWalletModal;
