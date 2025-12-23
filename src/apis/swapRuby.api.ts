import restConnector from "@/connectors/AxiosRestConnector";
import {
  DEFAULT_NETWORK,
  DEFAULT_PAGE_SIZE,
  DEFAULT_SORT,
} from "@/constants/commons";
import { genCaptchaHeader } from "@/utils/captcha";

export const depositRuby = async ({
  userAddress,
  network = DEFAULT_NETWORK,
  txHash,
  signature,
  captchaToken,
}: {
  userAddress: string;
  network?: string;
  txHash: string;
  signature: string;
  captchaToken: string;
}) => {
  const { data } = await restConnector().post(
    "/user-deposits/wvpc-to-ruby",
    {
      userAddress,
      network,
      txHash,
      signature,
    },
    {
      ...genCaptchaHeader(captchaToken),
    },
  );

  return data;
};

export const getDepositRubyHistory = async ({
  userAddress,
  status,
  fromDate,
  toDate,
  offset,
  limit = DEFAULT_PAGE_SIZE,
  sort = DEFAULT_SORT,
  captchaToken,
}: {
  userAddress: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  limit?: number;
  sort?: string;
  offset?: number;
  captchaToken: string;
}) => {
  const { data } = await restConnector().get("/user-deposits/histories", {
    params: {
      userAddress,
      status,
      fromDate,
      toDate,
      limit,
      offset,
      sort,
    },
    ...genCaptchaHeader(captchaToken),
  });

  return data;
};
