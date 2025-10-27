"use client";

import { useEffect } from "react";
import axios from "axios";
import { useReCaptcha } from "next-recaptcha-v3";
import { Address, formatUnits } from "viem";
import { useAccount } from "wagmi";
import { getBalance } from "@wagmi/core";
import { useBoundActions } from "@/hooks/useBoundActions";
import { URL_GET_WVPC_PRICE_RATE_UPDATE } from "@/utils/url";
import { getMyReferralInfo, getMyReferralReward } from "@/apis/marketPlace.api";
import { isProduction } from "@/constants/commons";
import { getGiftboxStatus } from "@/apis/giftbox.api";
import { config } from "@/wagmi/config";
import { CONTRACT_ADDRESS, DEFAULT_DECIMAL } from "@/constants/web3";
import { useAppSelector } from "@/hooks/store";
import { parseCurrencyToEToken } from "@/utils/marketPlace";
import { useLinkWalletForLoggedInUser } from "@/hooks/useLinkWalletForLoggedInUser";

const HandleDataLayout = () => {
  const { setMarketPlaceProps, setGiftboxProps } = useBoundActions();
  const { executeRecaptcha, loaded } = useReCaptcha();
  const { address } = useAccount();
  const selectedCurrency = useAppSelector(
    (state) => state.marketPlace.selectedCurrency,
  );
  const selectedChainId = useAppSelector(
    (state) => state.walletConnect.selectedChainId,
  );
  const isConnectedWallet = useAppSelector(
    (state) =>
      state.walletConnect.userWallet && state.walletConnect.userSignature,
  );

  const profile = useAppSelector((state) => state.authentication.profile);

  const { handleLinkWalletForLoggedInUser } = useLinkWalletForLoggedInUser();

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
      if (!profile.userId && profile.email) {
        await handleLinkWalletForLoggedInUser(address as string);
      }
      const token = await executeRecaptcha("get_my_ref_info");
      const data = await getMyReferralInfo(address as Address, token);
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
      const token = await executeRecaptcha("get_my_ref_reward");
      const data = await getMyReferralReward(address as Address, token);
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
      const token = await executeRecaptcha("get_giftbox_status");
      const data = await getGiftboxStatus(address as Address, token);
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
        setMarketPlaceProps({
          myWalletBalance: 0,
        });
        return;
      }

      const balance = await getBalance(config, {
        address: address as Address,
        chainId: selectedChainId,
        token: tokenAddress,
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
    if (!address || !isConnectedWallet || !selectedChainId) return;

    handleGetWalletBalance();
  }, [address, selectedChainId, selectedCurrency, isConnectedWallet]);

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
