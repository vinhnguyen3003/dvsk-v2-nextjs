import restConnector from "@/connectors/AxiosRestConnector";
import { DEFAULT_NETWORK } from "@/constants/commons";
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
