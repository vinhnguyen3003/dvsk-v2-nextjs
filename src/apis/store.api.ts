import restConnector from "@/connectors/AxiosRestConnector";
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
    "/purchase-packages/buy",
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
