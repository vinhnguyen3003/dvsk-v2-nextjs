"use client";

import Image from "next/image";
import { useAccount, useDisconnect } from "wagmi";
import { Wallet } from "lucide-react";

import { Button } from "@/components/ui/Button";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/Dialog";
import { GET_STATIC_IMAGE_URL, isProduction } from "@/constants/commons";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { formatTrxId } from "@/utils/format";
import { toast } from "@/hooks/useToast";
import { useHandleCopy } from "@/hooks/useHandleCopy";
import { removeAuthCookies } from "@/utils/auth";
import { E_CONNECTOR_DISPLAY_NAMES } from "@/constants/web3";

const WalletToolsModal = () => {
  const { setWalletConnectProps } = useBoundActions();
  const { address } = useAccount();
  const { disconnect } = useDisconnect();
  const [handleCopy] = useHandleCopy();
  const isOpenModalWalletTools = useAppSelector(
    (state) => state.walletConnect.isOpenModalWalletTools,
  );
  const handleDisconnect = async () => {
    try {
      disconnect();
      removeAuthCookies();
      setWalletConnectProps({
        userSignature: "",
        userWallet: "",
        walletSelected: E_CONNECTOR_DISPLAY_NAMES.UNKNOWN,
      });

      toast({
        description: "Ngắt kết nối ví thành công!",
        status: "success",
        duration: 2000,
      });
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  const handleToggleWalletToolsModal = () => {
    setWalletConnectProps({ isOpenModalWalletTools: !isOpenModalWalletTools });
  };

  const handleClickCopy = () => {
    if (!address) return;
    handleCopy(address);
  };

  return (
    <Dialog
      open={isOpenModalWalletTools}
      onOpenChange={handleToggleWalletToolsModal}
    >
      <DialogTitle></DialogTitle>
      {address && (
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

            <div className="flex w-full flex-col items-center justify-center gap-4">
              <Button
                onClick={handleClickCopy}
                variant="primary"
                className="flex w-full items-center gap-2 font-semibold"
              >
                <Wallet size={20} />
                {address && formatTrxId(address, 6)}
                <span>
                  <i className="icon-copy-icon" />
                </span>
              </Button>
              <Button
                variant="primary"
                className="w-full font-semibold"
                onClick={handleDisconnect}
              >
                Disconnect
              </Button>
            </div>

            <Image
              src={`${GET_STATIC_IMAGE_URL}/assets/images/modal-bg.png`}
              alt="background"
              width={400}
              height={400}
              className="absolute inset-0 z-[-1] h-full w-full object-fill object-center"
            />
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
};

export default WalletToolsModal;
