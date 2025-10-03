import restConnector from "@/connectors/AxiosRestConnector";

interface ISignInRequest {
  email: string;
  password: string;
}

interface ISignUpRequest {
  email: string;
  password: string;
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
