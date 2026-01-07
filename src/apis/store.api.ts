import restConnector from "@/connectors/AxiosRestConnector";
import { DEFAULT_PAGE_SIZE, DEFAULT_SORT } from "@/constants/commons";
import { AcceptCurrency, PackageName, PackageType } from "@/types/store";
import { genCaptchaHeader } from "@/utils/captcha";

export const getPackageList = async () => {
  const { data } = await restConnector().get("/packages");

  return data;
};

export const buyPackage = async ({
  captchaToken,
  packageName,
  type,
  currency,
}: {
  captchaToken: string;
  packageName: PackageName;
  type: PackageType;
  currency: AcceptCurrency;
}) => {
  const { data } = await restConnector().post(
    "/packages/buy",
    {
      packageName,
      type,
      currency,
    },
    genCaptchaHeader(captchaToken),
  );

  return data;
};

export const getBuyPackagesHistory = async ({
  status,
  name,
  fromDate,
  toDate,
  limit = DEFAULT_PAGE_SIZE,
  sort = DEFAULT_SORT,
  offset,
}: {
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
      status,
      name,
      fromDate,
      toDate,
      limit,
      sort,
      offset,
    },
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

export const getUserPurchaseSummary = async () => {
  const data = await restConnector().get("item-boxes/purchase-summary");

  return data;
};

export const getChestPurchaseHistory = async ({
  openStatus,
  status,
  fromDate,
  toDate,
  limit = DEFAULT_PAGE_SIZE,
  offset,
  sort = DEFAULT_SORT,
}: {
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
      openStatus,
      status,
      fromDate,
      toDate,
      limit,
      offset,
      sort,
    },
  });

  return data;
};

export const getAllowBuyMilitaryPackages = async () => {
  const { data } = await restConnector().get("/packages/eligibility-card");

  return data;
};

export const getLuckyChestList = async () => {
  const { data } = await restConnector().get("/reward-chest");

  return data;
};

export const getLuckyChestPurchaseHistory = async ({
  fromDate,
  toDate,
  limit = DEFAULT_PAGE_SIZE,
  offset,
  sort = DEFAULT_SORT,
  status,
  openStatus,
}: {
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
    },
  );

  return data;
};

export const buyLuckyChest = async ({
  captchaToken,
  currency,
  amount,
  chestId,
}: {
  captchaToken: string;
  currency: AcceptCurrency;
  amount: number;
  chestId: string;
}) => {
  const { data } = await restConnector().post(
    `reward-chest/${chestId}/purchase`,
    {
      currency,
      amount,
    },
    genCaptchaHeader(captchaToken),
  );

  return data;
};
