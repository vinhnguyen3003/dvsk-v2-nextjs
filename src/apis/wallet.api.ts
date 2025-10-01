import restConnector from "@/connectors/AxiosRestConnector";

export const linkWallet = async (walletAddress: string) => {
  const { data } = await restConnector().post("/user-referrals/link-wallet", {
    walletAddress,
  });

  return data;
};

export const getLinkedWalletAccountProfile = async () => {
  const { data } = await restConnector().get("/user-referrals/view");

  return data;
};
