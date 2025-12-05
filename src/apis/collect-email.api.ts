import restConnector from "@/connectors/AxiosRestConnector";
import { genCaptchaHeader } from "@/utils/captcha";

export const postCollectEmail = async ({
  email,
  captchaToken,
}: {
  email: string;
  captchaToken: string;
}) => {
  const { data } = await restConnector().post(
    "/collect-email",
    {
      email,
      captchaToken,
    },
    genCaptchaHeader(captchaToken),
  );

  return data;
};
