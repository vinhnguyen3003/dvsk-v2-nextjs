export const genClaimRefRewardSign = (userAddress: string) => {
  return `I want to claim referral reward for my address at ${userAddress}`;
};

export const genBuyGifboxSign = ({
  boxNumber,
  userAddress,
  txHash,
}: {
  boxNumber: number;
  userAddress: string;
  txHash: string;
}) => {
  return `
  I want to buy box ${boxNumber} for my address at ${userAddress.toLowerCase()}. My txHash is ${txHash}
  `;
};
export const genLockGiftboxSign = ({
  boxNumber,
  userAddress,
}: {
  boxNumber: number;
  userAddress: string;
}) => {
  return `I want to buy box ${boxNumber} for my address at ${userAddress.toLowerCase()}`;
};
