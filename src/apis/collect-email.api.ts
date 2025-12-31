import restConnector from "@/connectors/AxiosRestConnector";
import { ACCESS_TOKEN } from "@/constants/auth";
import { SubmissionPayload } from "@/types/submission";
import { genCaptchaHeader } from "@/utils/captcha";
import Cookie from "js-cookie";

export const postSubmission = async ({
  formData,
  captchaToken,
}: {
  formData: SubmissionPayload;
  captchaToken: string;
}) => {
  const accessToken = Cookie.get(ACCESS_TOKEN);
  if (!accessToken) return null;

  const { data } = await restConnector().post(
    "/submissions",
    formData,
    genCaptchaHeader(captchaToken),
  );

  return data;
};
