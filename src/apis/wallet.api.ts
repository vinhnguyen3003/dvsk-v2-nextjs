import testConnector from "@/connectors/TestConnector";

export const linkWallet = async (walletAddress: string) => {
  const { data } = await testConnector().post("/user-referrals/link-wallet", {
    walletAddress,
  });

  return data;
};
