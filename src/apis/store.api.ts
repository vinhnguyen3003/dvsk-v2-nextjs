import restConnector from "@/connectors/AxiosRestConnector";
import { genCaptchaHeader } from "@/utils/captcha";

export const getPackageList = async (token: string) => {
  const { data } = await restConnector().get("/packages", {
    ...genCaptchaHeader(token),
  });

  return data;
};
