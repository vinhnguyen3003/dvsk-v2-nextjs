import restConnector from "@/connectors/AxiosRestConnector";
import { USER_GENERATED_WALLET_TYPE } from "@/types/common";
import { CryptoWalletName } from "@/types/wallet";
import { genCaptchaHeader } from "@/utils/captcha";

interface ICreateCardCryptoWalletRequest {
  name: string;
  type?: USER_GENERATED_WALLET_TYPE;
  captchaToken: string;
}

export const getCryptoWalletAvailibility = async (name: CryptoWalletName) => {
  const { data } = await restConnector().get(`/user/crypto-wallets/${name}`);

  return data;
};

export const createCryptoWallet = async ({
  captchaToken,
  ...params
}: ICreateCardCryptoWalletRequest) => {
  const { data } = await restConnector().post(
    "/user/crypto-wallets",
    {
      ...params,
    },
    genCaptchaHeader(captchaToken),
  );

  return data;
};
