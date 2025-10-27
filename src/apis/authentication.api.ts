import restConnector from "@/connectors/AxiosRestConnector";
import { ACCESS_TOKEN } from "@/constants/auth";
import { genCaptchaHeader } from "@/utils/captcha";
import Cookie from "js-cookie";

interface ISignInRequest {
  email: string;
  password: string;
}

interface ISignUpRequest {
  email: string;
  password: string;
}

interface IChangePassword {
  oldPassword: string;
  newPassword: string;
}

export const signIn = async (formData: ISignInRequest, token: string) => {
  const { data } = await restConnector().post("/auth/login", formData, {
    ...genCaptchaHeader(token),
  });

  return data;
};

export const signUp = async (formData: ISignUpRequest, token: string) => {
  const { data } = await restConnector().post("/auth/register", formData, {
    ...genCaptchaHeader(token),
  });

  return data;
};

export const getProfile = async (token: string) => {
  const accessToken = Cookie.get(ACCESS_TOKEN);
  if (!accessToken) return null;

  const { data } = await restConnector().get("/user-referrals/whoami", {
    ...genCaptchaHeader(token),
  });

  return data;
};

export const signUpWithWallet = async (
  formData: ISignUpRequest,
  walletAddress: string,
  token: string,
) => {
  const { data } = await restConnector().put(
    `/user-referrals/walletAddress/${walletAddress}`,
    formData,
    {
      ...genCaptchaHeader(token),
    },
  );

  return data;
};

export const forgotPassword = async (email: string, token: string) => {
  const { data } = await restConnector().post(
    "/auth/forgot-password",
    {
      email,
    },
    {
      ...genCaptchaHeader(token),
    },
  );

  return data;
};

export const changePassword = async (
  formData: IChangePassword,
  token: string,
) => {
  const { data } = await restConnector().post(
    "/auth/change-password",
    formData,
    {
      ...genCaptchaHeader(token),
    },
  );

  return data;
};

export const verifyEmail = async (token: string, captchaToken: string) => {
  const { data } = await restConnector().post(
    "/auth/verify-email",
    {
      token,
    },
    {
      ...genCaptchaHeader(captchaToken),
    },
  );

  return data;
};

export const resendEmail = async (email: string, token: string) => {
  const { data } = await restConnector().post(
    "/auth/resend-email",
    {
      email,
    },
    {
      ...genCaptchaHeader(token),
    },
  );

  return data;
};
