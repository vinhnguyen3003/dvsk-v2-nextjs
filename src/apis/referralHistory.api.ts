import restConnector from "@/connectors/AxiosRestConnector";
import { isProduction } from "@/constants/commons";
import { genCaptchaHeader } from "@/utils/captcha";

export const getUserReferralHistory = async (
  userAddress: string | undefined,
  token: string,
) => {
  try {
    const { data } = await restConnector().get(`/user-referrals/history`, {
      params: {
        userAddress,
      },
      ...genCaptchaHeader(token),
    });

    return data;
  } catch (error) {
    if (!isProduction) console.log(error);
  }
};
