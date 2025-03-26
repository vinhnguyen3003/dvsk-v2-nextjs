"use client";

import { useEffect } from "react";
import Image from "next/image";
import { useAccount, useSwitchChain } from "wagmi";

import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/Dialog";
import { CHAIN_ID } from "@/constants/web3";
import { GET_STATIC_IMAGE_URL } from "@/constants/commons";
import ConnectWalletModalContent from "./ConnectWalletModalContent";

const ChooseWalletModal = () => {
  const { setWalletConnectProps } = useBoundActions();
  const isOpenModalConnectWallet = useAppSelector(
    (state) => state.walletConnect.isOpenModalConnectWallet,
  );
  const { chain, address } = useAccount();
  const { switchChain } = useSwitchChain();

  const handleToggleModal = () => {
    setWalletConnectProps({
      isOpenModalConnectWallet: !isOpenModalConnectWallet,
      isShowSignAndConnect: false,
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
      <DialogTitle></DialogTitle>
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
