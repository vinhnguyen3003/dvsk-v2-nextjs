import restConnector from "@/connectors/AxiosRestConnector";
import { genCaptchaHeader } from "@/utils/captcha";

export const getGiftboxStatus = async (userAddress: string, token: string) => {
  const { data } = await restConnector().get("/giftboxes/status", {
    params: {
      userAddress,
    },
    ...genCaptchaHeader(token),
  });

  return data;
};

export const getGiftboxHistory = async ({
  limit = 10,
  offset = 0,
  sort = "-updatedAt",
  userAddress,
  token,
  includeDeleted = true,
}: {
  limit?: number;
  sort?: string;
  offset?: number;
  userAddress: string;
  token: string;
  includeDeleted?: boolean;
}) => {
  const { data } = await restConnector().get("/giftboxes/histories", {
    params: {
      userAddress,
      includeDeleted,
      limit,
      offset,
      sort,
    },
    ...genCaptchaHeader(token),
  });

  return data;
};

export const lockGiftbox = async ({
  userAddress,
  sleepTime,
  boxNumber,
  signature,
  token,
}: {
  userAddress: string;
  sleepTime?: number;
  boxNumber: number;
  signature: string;
  token: string;
}) => {
  const { data } = await restConnector().post(
    "/giftboxes/lock",
    {
      userAddress,
      sleepTime,
      boxNumber,
      signature,
      token,
    },
    genCaptchaHeader(token),
  );
  return data;
};

export const buyGiftbox = async ({
  userAddress,
  sleepTime,
  boxNumber,
  signature,
  amount,
  currency,
  token,
  txHash,
}: {
  userAddress: string;
  sleepTime?: number;
  boxNumber: number;
  signature: string;
  amount: string;
  currency: string;
  token: string;
  txHash: string;
}) => {
  const { data } = await restConnector().post(
    "/giftboxes/buy",
    {
      userAddress,
      sleepTime,
      boxNumber,
      signature,
      amount,
      currency,
      txHash,
    },
    genCaptchaHeader(token),
  );
  return data;
};
