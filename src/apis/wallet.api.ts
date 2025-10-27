import restConnector from "@/connectors/AxiosRestConnector";
import { genCaptchaHeader } from "@/utils/captcha";

export const linkWallet = async (walletAddress: string, token: string) => {
  const { data } = await restConnector().post(
    "/user-referrals/link-wallet",
    {
      walletAddress,
    },
    {
      ...genCaptchaHeader(token),
    },
  );

  return data;
};
