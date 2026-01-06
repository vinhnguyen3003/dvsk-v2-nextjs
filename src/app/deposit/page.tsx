"use client";

import { useState } from "react";
import Image from "next/image";
import { useReCaptcha } from "next-recaptcha-v3";
import BackToButton from "@/components/commons/BackToButton";
import { DepositQR } from "@/components/commons/ScanQR/deposit-qr/DepositQR";
import ReceiveWalletAddressPanel from "@/components/commons/ScanQR/deposit-qr/receive-wallet-address-panels/ReceiveWalletAddressPanel";
import { GET_STATIC_IMAGE_URL, isProduction } from "@/constants/commons";
import { cn } from "@/utils";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { CryptoWalletName } from "@/types/wallet";
import DepositDataHandler from "@/components/pages/deposits/DepositDataHandler";
import { createCryptoWallet } from "@/apis/cryptoWallet.api";
import { USER_GENERATED_WALLET_TYPE } from "@/types/common";
import DoubleCycleLoading from "@/components/commons/DoubleCycleLoading";
import { useFetchProfile } from "@/hooks/useFetchProfile";

const DepositPage = () => {
  const { executeRecaptcha } = useReCaptcha();
  const { setWalletProps } = useBoundActions();
  const [isCreatingCryptoWallet, setIsCreatingCryptoWallet] = useState(false);

  const isCheckingCryptoWalletAvailability = useAppSelector(
    (state) => state.wallet.isCheckingCryptoWalletAvailability,
  );
  const cardDepositCryptoWallet = useAppSelector(
    (state) => state.wallet.availableCryptoWallets[CryptoWalletName.Deposit],
  );
  const { handleFetchProfile } = useFetchProfile();

  const handleCreateCardCryptoWallet = async () => {
    try {
      const captchaToken = await executeRecaptcha("create_crypto_wallet");

      setIsCreatingCryptoWallet(true);

      const res = await createCryptoWallet({
        captchaToken,
        name: CryptoWalletName.Deposit,
        type: USER_GENERATED_WALLET_TYPE.EVM,
      });

      if (res.success) {
        setWalletProps({
          availableCryptoWallets: {
            [CryptoWalletName.Deposit]: {
              available: false,
              walletName: CryptoWalletName.Deposit,
              walletAddress: res.data,
            },
          },
        });
        handleFetchProfile();
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    } finally {
      setIsCreatingCryptoWallet(false);
    }
  };

  const renderDepositContent = () => {
    if (isCheckingCryptoWalletAvailability) {
      return (
        <DoubleCycleLoading
          className="h-[50vh]"
          innerClassName="border-t-primary"
          outerClassName="border-t-primary"
        />
      );
    }

    if (!cardDepositCryptoWallet?.available) {
      return <DepositQR />;
    }

    return (
      <ReceiveWalletAddressPanel
        onConfirm={handleCreateCardCryptoWallet}
        isLoading={isCreatingCryptoWallet}
      />
    );
  };

  return (
    <div className="relative">
      <DepositDataHandler />
      <div
        style={{
          backgroundImage: `url(${GET_STATIC_IMAGE_URL}/assets/images/characters/character-info-desktop-bg.png)`,
        }}
        className="relative mt-20 hidden min-h-[60vh] w-full overflow-hidden bg-cover bg-center bg-no-repeat px-6 lg:block lg:h-[calc(100vh-84px)] lg:max-h-[1080px]"
      >
        <BackToButton className="lg:left-14 lg:top-24" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#FEFEFCE5] to-[#F4F4EDE5]" />
        <div className="absolute bottom-0 left-0 z-[3] h-1/2 w-full bg-gradient-to-b from-transparent to-[#F4F4ED] lg:h-1/4" />
        <Image
          src={`${GET_STATIC_IMAGE_URL}/assets/images/characters/models/3D/ngo-luc.png`}
          alt="divider"
          width={1500}
          height={2000}
          className="absolute left-0 top-[20%] h-auto w-full scale-[160%] object-fill lg:right-0 lg:top-[30%] lg:h-[100vh] lg:w-auto lg:scale-[180%] min-[1920px]:-right-[5%] min-[1920px]:scale-[140%]"
        />
      </div>
      <div className="relative right-0 top-0 z-10 mt-[-2px] flex h-auto w-full flex-col items-start justify-start gap-6 bg-[#F4F4ED] pb-10 lg:absolute lg:top-[52px] lg:mt-0 lg:h-[calc(100vh-103px)] lg:max-h-[1080px] lg:w-2/3 lg:items-center lg:gap-2 lg:overflow-y-auto lg:bg-transparent lg:pt-0 xl:w-1/2 min-[1920px]:justify-center">
        <BackToButton
          label="Trở về"
          className={cn("flex lg:hidden", "relative px-4", "translate-y-0")}
          classNameLabel="!inline-block text-sm"
          classNameIcon="h-6 w-6"
        />

        <div className="flex max-h-[90%] max-w-[540px] items-start justify-center overflow-y-auto px-4 lg:px-0">
          {renderDepositContent()}
        </div>
      </div>
    </div>
  );
};

export default DepositPage;
