import restConnector from "@/connectors/AxiosRestConnector";
import { SubmissionPayload } from "@/types/submission";
import { genCaptchaHeader } from "@/utils/captcha";

export const postSubmission = async ({
  formData,
  captchaToken,
}: {
  formData: SubmissionPayload;
  captchaToken: string;
}) => {
  const { data } = await restConnector().post(
    "/submissions",
    {
      formData,
      captchaToken,
    },
    genCaptchaHeader(captchaToken),
  );

  return data;
};
