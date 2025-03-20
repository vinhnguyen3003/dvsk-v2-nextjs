import restConnector from "@/connectors/AxiosRestConnector";
import { DEFAULT_PAGE_SIZE, DEFAULT_SORT } from "@/constants/commons";
import { AcceptCurrency, PackageName, PackageType } from "@/types/store";
import { genCaptchaHeader } from "@/utils/captcha";

export const getPackageList = async (token: string) => {
  const { data } = await restConnector().get("/packages", {
    ...genCaptchaHeader(token),
  });

  return data;
};

export const buyPackage = async ({
  captchaToken,
  walletAddress,
  signature,
  packageName,
  type,
  currency,
}: {
  captchaToken: string;
  walletAddress: string;
  signature: string;
  packageName: PackageName;
  type: PackageType;
  currency: AcceptCurrency;
}) => {
  const { data } = await restConnector().post(
    "/packages/buy",
    {
      walletAddress,
      signature,
      packageName,
      type,
      currency,
    },
    genCaptchaHeader(captchaToken),
  );

  return data;
};

export const getBuyPackagesHistory = async ({
  captchaToken,
  walletAddress,
  status,
  name,
  fromDate,
  toDate,
  limit = DEFAULT_PAGE_SIZE,
  sort = DEFAULT_SORT,
  offset,
}: {
  captchaToken: string;
  walletAddress: string;
  status?: string;
  name?: string;
  fromDate?: string;
  toDate?: string;
  limit?: number;
  sort?: string;
  offset?: number;
}) => {
  const { data } = await restConnector().get("/purchase-packages/histories", {
    params: {
      walletAddress,
      status,
      name,
      fromDate,
      toDate,
      limit,
      sort,
      offset,
    },
    ...genCaptchaHeader(captchaToken),
  });

  return data;
};

export const buyChest = async ({
  captchaToken,
  userAddress,
  signature,
}: {
  captchaToken: string;
  userAddress: string;
  signature: string;
}) => {
  const { data } = await restConnector().post(
    "/itemboxes/buy",
    {
      userAddress,
      signature,
    },
    genCaptchaHeader(captchaToken),
  );

  return data;
};

export const claimTraderCard = async ({
  captchaToken,
  userAddress,
  signature,
}: {
  captchaToken: string;
  userAddress: string;
  signature: string;
}) => {
  const { data } = await restConnector().post(
    "",
    {
      userAddress,
      signature,
    },
    genCaptchaHeader(captchaToken),
  );

  return data;
};

export const getUserPurchaseSummary = async ({
  walletAddress,
  captchaToken,
}: {
  walletAddress: string;
  captchaToken: string;
}) => {
  const data = await restConnector().get("item-boxes/purchase-summary", {
    params: {
      walletAddress,
    },
    ...genCaptchaHeader(captchaToken),
  });

  return data;
};
