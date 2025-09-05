"use client";

import { useEffect } from "react";
import axios from "axios";
import { useReCaptcha } from "next-recaptcha-v3";
import { formatUnits } from "viem";
import { useAccount } from "wagmi";
import { getBalance } from "@wagmi/core";
import { useBoundActions } from "@/hooks/useBoundActions";
import { URL_GET_WVPC_PRICE_RATE_UPDATE } from "@/utils/url";
import { getMyReferralInfo, getMyReferralReward } from "@/apis/marketPlace.api";
import { isProduction } from "@/constants/commons";
import { getGiftboxStatus } from "@/apis/giftbox.api";
import { config } from "@/wagmi/config";
import {
  CONTRACT_ADDRESS,
  DEFAULT_DECIMAL,
  E_NETWORK_ID,
} from "@/constants/web3";
import { useAppSelector } from "@/hooks/store";
import { parseCurrencyToEToken } from "@/utils/marketPlace";

const HandleDataLayout = () => {
  const { setMarketPlaceProps, setGiftboxProps } = useBoundActions();
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { address, chainId } = useAccount();
  const selectedCurrency = useAppSelector(
    (state) => state.marketPlace.selectedCurrency,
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

        setMarketPlaceProps({
          wvpcPriceRate: usd_price_latest,
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  const handleGetMyReferralInfo = async () => {
    try {
      const token = await executeRecaptcha("form_submit");
      const data = await getMyReferralInfo(address as string, token);
      if (data.success) {
        setMarketPlaceProps({
          myReferralInfo: data.data,
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  const handleGetMyReferralReward = async () => {
    try {
      const token = await executeRecaptcha("form_submit");
      const data = await getMyReferralReward(address as string, token);
      if (data.success) {
        setMarketPlaceProps({
          myReferralReward: data.data,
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
      const balance = await getBalance(config, {
        address: address as `0x${string}`,
        chainId: chainId as E_NETWORK_ID,
        token: CONTRACT_ADDRESS[parseToken][
          chainId as E_NETWORK_ID
        ] as `0x${string}`,
      });
      const parseBalance = formatUnits(balance.value, DEFAULT_DECIMAL);
      if (parseBalance) {
        setMarketPlaceProps({
          myWalletBalance: Number(parseBalance),
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  useEffect(() => {
    if (!address || !isConnectedWallet || !chainId) return;

    handleGetWalletBalance();
  }, [address, chainId, selectedCurrency, isConnectedWallet]);

  useEffect(() => {
    if (!address || !isConnectedWallet || !loaded) return;

    handleGetMyReferralInfo();
    handleGetMyReferralReward();
    handleGetGiftboxStatus();
  }, [address, loaded, isConnectedWallet]);

  useEffect(() => {
    handleGetWvpcPriceRate();
  }, []);

  return null;
};

export default HandleDataLayout;
