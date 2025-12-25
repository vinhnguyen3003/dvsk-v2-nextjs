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
  const { data } = await restConnector().get("/packages/purchase-histories", {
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
    "/item-boxes/buy",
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

export const getChestPurchaseHistory = async ({
  captchaToken,
  userAddress,
  openStatus,
  status,
  fromDate,
  toDate,
  limit = DEFAULT_PAGE_SIZE,
  offset,
  sort = DEFAULT_SORT,
}: {
  captchaToken: string;
  userAddress: string;
  openStatus?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  limit?: number;
  offset?: number;
  sort?: string;
}) => {
  const { data } = await restConnector().get("/item-boxes/purchase-histories", {
    params: {
      userAddress,
      openStatus,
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

export const getAllowBuyMilitaryPackages = async (token: string) => {
  const { data } = await restConnector().get("/packages/eligibility-card", {
    ...genCaptchaHeader(token),
  });

  return data;
};

export const getLuckyChestList = async (token: string) => {
  const { data } = await restConnector().get("/reward-chest", {
    ...genCaptchaHeader(token),
  });

  return data;
};

export const getLuckyChestPurchaseHistory = async ({
  captchaToken,
  fromDate,
  toDate,
  limit = DEFAULT_PAGE_SIZE,
  offset,
  sort = DEFAULT_SORT,
  status,
  openStatus,
}: {
  captchaToken: string;
  fromDate?: string;
  toDate?: string;
  limit?: number;
  offset?: number;
  sort?: string;
  status?: string;
  openStatus?: string;
}) => {
  const { data } = await restConnector().get(
    "/reward-chest/purchase-histories",
    {
      params: {
        fromDate,
        toDate,
        limit,
        offset,
        sort,
        status,
        openStatus,
      },
      ...genCaptchaHeader(captchaToken),
    },
  );

  return data;
};

export const buyLuckyChest = async ({
  captchaToken,
  currency,
  amount,
  signature,
  chestId,
}: {
  captchaToken: string;
  currency: AcceptCurrency;
  amount: number;
  signature: string;
  chestId: string;
}) => {
  const { data } = await restConnector().post(
    `reward-chest/${chestId}/purchase`,
    {
      currency,
      amount,
      signature,
    },
    genCaptchaHeader(captchaToken),
  );

  return data;
};
