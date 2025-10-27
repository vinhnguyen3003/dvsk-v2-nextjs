import restConnector from "@/connectors/AxiosRestConnector";
import { ACCESS_TOKEN } from "@/constants/auth";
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

export const signIn = async (formData: ISignInRequest) => {
  const { data } = await restConnector().post("/auth/login", formData);

  return data;
};

export const signUp = async (formData: ISignUpRequest) => {
  const { data } = await restConnector().post("/auth/register", formData);

  return data;
};

export const getProfile = async () => {
  const accessToken = Cookie.get(ACCESS_TOKEN);
  if (!accessToken) return null;

  const { data } = await restConnector().get("/user-referrals/whoami");

  return data;
};

export const signUpWithWallet = async (
  formData: ISignUpRequest,
  walletAddress: string,
) => {
  const { data } = await restConnector().put(
    `/user-referrals/walletAddress/${walletAddress}`,
    formData,
  );

  return data;
};

export const forgotPassword = async (email: string) => {
  const { data } = await restConnector().post("/auth/forgot-password", {
    email,
  });

  return data;
};

export const changePassword = async (formData: IChangePassword) => {
  const { data } = await restConnector().post(
    "/auth/change-password",
    formData,
  );

  return data;
};

export const verifyEmail = async (token: string) => {
  const { data } = await restConnector().post("/auth/verify-email", {
    token,
  });

  return data;
};

export const resendEmail = async (email: string) => {
  const { data } = await restConnector().post("/auth/resend-email", {
    email,
  });

  return data;
};
