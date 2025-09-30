import restConnector from "@/connectors/AxiosRestConnector";

interface ISignInRequest {
  email: string;
  password: string;
}

interface ISignUpRequest {
  email: string;
  password: string;
}

export const signIn = async (params: ISignInRequest) => {
  const { data } = await restConnector().post("/auth/login", {
    ...params,
  });

  return data;
};

export const signUp = async (params: ISignUpRequest) => {
  const { data } = await restConnector().post("/auth/register", {
    ...params,
  });

  return data;
};
