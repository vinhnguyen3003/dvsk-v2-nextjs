"use client";

import { useEffect } from "react";
import axios from "axios";
import { useReCaptcha } from "next-recaptcha-v3";
import { useBoundActions } from "@/hooks/useBoundActions";
import { URL_GET_WVPC_PRICE_RATE } from "@/utils/url";
import { getMyReferralInfo, getMyReferralReward } from "@/apis/marketPlace.api";
import { isProduction } from "@/constants/commons";
import { getGiftboxStatus } from "@/apis/giftbox.api";

const HandleDataLayout = () => {
  const { setMarketPlaceProps, setGiftboxProps } = useBoundActions();
  const { executeRecaptcha, loaded } = useReCaptcha();
  const account = "0x5976f44a317cA866420B2d6B715C7390DD41D1a9";

  const handleGetWvpcPriceRate = async () => {
    try {
      const data = await axios.get(URL_GET_WVPC_PRICE_RATE);

      if (data.status) {
        setMarketPlaceProps({
          wvpcPriceRate: data.data.summary.usd_price_latest,
        });
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleGetMyReferralInfo = async () => {
    try {
      const token = await executeRecaptcha("form_submit");
      const data = await getMyReferralInfo(account, token);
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
      const data = await getMyReferralReward(account, token);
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
      const data = await getGiftboxStatus(account, token);
      if (data.success) {
        setGiftboxProps({
          giftboxData: data.data,
        });
      }
    } catch (error) {
      if (!isProduction) console.log(error);
    }
  };

  useEffect(() => {
    if (!account || !loaded) return;

    handleGetMyReferralInfo();
    handleGetMyReferralReward();
    handleGetGiftboxStatus();
  }, [account, loaded]);

  useEffect(() => {
    handleGetWvpcPriceRate();
  }, []);

  return null;
};

export default HandleDataLayout;
