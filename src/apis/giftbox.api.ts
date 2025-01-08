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
