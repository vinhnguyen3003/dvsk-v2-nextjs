"use client";

import { useEffect } from "react";
import { useReCaptcha } from "next-recaptcha-v3";
import { Address, formatUnits } from "viem";
import { useAccount } from "wagmi";
import axios from "axios";
import { getBalance } from "@wagmi/core";
import { useBoundActions } from "@/hooks/useBoundActions";
import { isProduction } from "@/constants/commons";
import { getGiftboxStatus } from "@/apis/giftbox.api";
import { config } from "@/wagmi/config";
import { CONTRACT_ADDRESS, DEFAULT_DECIMAL } from "@/constants/web3";
import { useAppSelector } from "@/hooks/store";
import { parseCurrencyToEToken } from "@/utils/marketPlace";
import { URL_GET_WVPC_PRICE_RATE_UPDATE } from "@/utils/url";

const HandleDataLayout = () => {
  const { setGiftboxProps } = useBoundActions();
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { address } = useAccount();
  const selectedCurrency = useAppSelector(
    (state) => state.giftbox.selectedCurrency,
  );
  const selectedChainId = useAppSelector(
    (state) => state.walletConnect.selectedChainId,
  );
  const triggerReloadGiftboxData = useAppSelector(
    (state) => state.giftbox.triggerReloadGiftboxData,
  );
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const handleGetWvpcPriceRate = async () => {
    try {
      const response = await axios.get(URL_GET_WVPC_PRICE_RATE_UPDATE);

      if (response.status) {
        const usd_price_latest = response.data.data;

        setGiftboxProps({
          wvpcPriceRate: usd_price_latest,
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  const handleGetGiftboxStatus = async () => {
    try {
      const token = await executeRecaptcha("form_submit");
      const data = await getGiftboxStatus(address as string, token);
      if (data.success) {
        setGiftboxProps({
          giftboxData: data.data,
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  const handleGetWalletBalance = async () => {
    try {
      const parseToken = parseCurrencyToEToken(selectedCurrency);
      const tokenAddress = CONTRACT_ADDRESS[parseToken][
        selectedChainId
      ] as Address;

      if (!tokenAddress) {
        setGiftboxProps({
          myWalletBalance: 0,
        });
        return;
      }

      const balance = await getBalance(config, {
        address: address as `0x${string}`,
        chainId: selectedChainId,
        token: tokenAddress,
      });
      const parseBalance = formatUnits(balance.value, DEFAULT_DECIMAL);
      if (parseBalance) {
        setGiftboxProps({
          myWalletBalance: Number(parseBalance),
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  useEffect(() => {
    if (!address || !isConnectedWallet || !selectedChainId) return;

    handleGetWalletBalance();
  }, [address, selectedChainId, selectedCurrency, isConnectedWallet]);

  useEffect(() => {
    if (!address || !isConnectedWallet || !loaded) return;

    handleGetGiftboxStatus();
  }, [address, loaded, triggerReloadGiftboxData, isConnectedWallet]);

  useEffect(() => {
    handleGetWvpcPriceRate();
  }, []);

  return null;
};

export default HandleDataLayout;
