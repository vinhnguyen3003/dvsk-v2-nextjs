import restConnector from "@/connectors/AxiosRestConnector";
import { DEFAULT_PAGE_SIZE, DEFAULT_SORT } from "@/constants/commons";
import { ACCEPTED_CURRENCY } from "@/types/profile";
import { genCaptchaHeader } from "@/utils/captcha";
import { APP_WALLET } from "@/types/common";

export const getUserRubyBalance = async ({
  currency = ACCEPTED_CURRENCY.RUBY,
  walletName = APP_WALLET.GENERAL,
}: {
  currency?: ACCEPTED_CURRENCY;
  walletName: APP_WALLET;
}) => {
  const data = await restConnector().get("/balances/self", {
    params: {
      currency,
      walletName,
    },
  });

  return data;
};

export const getUserCommissionData = async () => {
  const data = await restConnector().get("/commissions/breakdown");

  return data;
};

export const getClaimSummary = async ({
  walletAddress,
  captchaToken,
}: {
  walletAddress: string;
  captchaToken: string;
}) => {
  const data = await restConnector().get("daily-check-in/claim-summary", {
    params: {
      walletAddress,
    },
    ...genCaptchaHeader(captchaToken),
  });

  return data;
};

export const getDailyBlessingHistory = async ({
  walletAddress,
  status,
  fromDate,
  toDate,
  offset,
  limit = DEFAULT_PAGE_SIZE,
  sort = DEFAULT_SORT,
  captchaToken,
}: {
  walletAddress: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  limit?: number;
  sort?: string;
  offset?: number;
  captchaToken: string;
}) => {
  const data = await restConnector().get("/daily-check-in/histories", {
    params: {
      walletAddress,
      status,
      fromDate,
      toDate,
      offset,
      limit,
      sort,
    },
    ...genCaptchaHeader(captchaToken),
  });

  return data;
};

export const claimDailyBlessing = async ({
  walletAddress,
  captchaToken,
  signature,
}: {
  walletAddress: string;
  captchaToken: string;
  signature: string;
}) => {
  const data = await restConnector().post(
    "/daily-check-in/claim",
    {
      walletAddress,
      signature,
    },
    {
      ...genCaptchaHeader(captchaToken),
    },
  );

  return data;
};

export const getDailyClaimStatus = async ({
  walletAddress,
  captchaToken,
}: {
  walletAddress: string;
  captchaToken: string;
}) => {
  const data = await restConnector().get("/daily-check-in/eligibility", {
    params: {
      walletAddress,
    },
    ...genCaptchaHeader(captchaToken),
  });

  return data;
};

export const getSystemConfig = async () => {
  const data = await restConnector().get("/system-configs");

  return data;
};

export const getRewardHistory = async ({
  walletAddress,
  commissionLevel,
  type,
  status,
  fromDate,
  toDate,
  offset,
  limit = DEFAULT_PAGE_SIZE,
  sort = DEFAULT_SORT,
  captchaToken,
}: {
  walletAddress: string;
  commissionLevel?: number;
  type?: string;
  status?: string;
  fromDate?: string;
  toDate?: string;
  limit?: number;
  sort?: string;
  offset?: number;
  captchaToken: string;
}) => {
  const data = await restConnector().get("/commission-payout-histories", {
    params: {
      walletAddress,
      commissionLevel,
      type,
      status,
      fromDate,
      toDate,
      offset,
      limit,
      sort,
    },
    ...genCaptchaHeader(captchaToken),
  });

  return data;
};
export const getInvitationHistory = async ({
  status,
  fromDate,
  toDate,
  offset,
  limit = DEFAULT_PAGE_SIZE,
  sort = DEFAULT_SORT,
  captchaToken,
}: {
  status?: string;
  fromDate?: string;
  toDate?: string;
  limit?: number;
  sort?: string;
  offset?: number;
  captchaToken: string;
}) => {
  const data = await restConnector().get("/user-referrals/direct", {
    params: {
      status,
      limit,
      offset,
      sort,
      fromDate,
      toDate,
    },
    ...genCaptchaHeader(captchaToken),
  });

  return data;
};

export const getBranchManagement = async ({
  walletAddress,
  captchaToken,
}: {
  walletAddress: string;
  captchaToken: string;
}) => {
  const data = await restConnector().get(
    `/commissions/branch/${walletAddress}`,
    {
      ...genCaptchaHeader(captchaToken),
    },
  );

  return data;
};
