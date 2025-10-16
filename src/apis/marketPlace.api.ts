import restConnector from "@/connectors/AxiosRestConnector";
import { genCaptchaHeader } from "@/utils/captcha";

export const getMyReferralInfo = async (
  address: string,
  token: string,
  signature?: string,
) => {
  const { data } = await restConnector({
    userWallet: address,
    userSignature: signature,
  }).get("/user-referrals/view", {
    params: {
      userId: address,
    },
    ...genCaptchaHeader(token),
  });

  return data;
};

export const getMyReferralReward = async (
  userAddress: string,
  token: string,
) => {
  const { data } = await restConnector().get("/user-referrals/rewards", {
    params: {
      userAddress,
    },
    ...genCaptchaHeader(token),
  });
  return data;
};

export const claimMyReferralReward = async ({
  userAddress,
  signature,
  token,
}: {
  userAddress: string;
  signature: string;
  token: string;
}) => {
  const { data } = await restConnector().post(
    "/user-referrals/rewards/claim",
    {
      userAddress,
      signature,
    },
    genCaptchaHeader(token),
  );
  return data;
};

export const applyReferralCode = async ({
  userId,
  token,
  referrerCode,
  signature,
}: {
  userId: string;
  token: string;
  referrerCode: string;
  signature: string;
}) => {
  const { data } = await restConnector().post(
    "/user-referrals",
    {
      userId,
      referrerCode,
      signature,
    },
    genCaptchaHeader(token),
  );
  return data;
};
