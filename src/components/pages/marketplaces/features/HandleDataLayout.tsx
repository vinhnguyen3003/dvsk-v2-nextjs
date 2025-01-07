"use client";

import { useEffect } from "react";
import axios from "axios";
import { useBoundActions } from "@/hooks/useBoundActions";
import { URL_GET_WVPC_PRICE_RATE } from "@/utils/url";

const HandleDataLayout = () => {
  const { setMarketPlaceProps } = useBoundActions();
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

  useEffect(() => {
    handleGetWvpcPriceRate();
  }, []);

  return null;
};

export default HandleDataLayout;
