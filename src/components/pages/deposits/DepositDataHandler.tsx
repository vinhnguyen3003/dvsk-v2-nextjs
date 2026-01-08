"use client";

import { useEffect } from "react";
import { useAppSelector } from "@/hooks/store";
import { useBoundActions } from "@/hooks/useBoundActions";
import { CryptoWalletName } from "@/types/wallet";
import { getCryptoWalletAvailibility } from "@/apis/cryptoWallet.api";

const DepositDataHandler = () => {
  const { setWalletProps } = useBoundActions();
  const isLoggedIn = useAppSelector((state) => state.authentication.isLoggedIn);

  const handleGetCryptoWalletAvailibility = async () => {
    setWalletProps({
      isCheckingCryptoWalletAvailability: true,
    });

    const res = await getCryptoWalletAvailibility(CryptoWalletName.Deposit);
    if (res.success) {
      setWalletProps({
        availableCryptoWallets: {
          [CryptoWalletName.Deposit]: res.data,
        },
      });
    }

    setWalletProps({
      isCheckingCryptoWalletAvailability: false,
    });
  };

  useEffect(() => {
    if (!isLoggedIn) return;

    handleGetCryptoWalletAvailibility();
  }, [isLoggedIn]);

  return null;
};

export default DepositDataHandler;
