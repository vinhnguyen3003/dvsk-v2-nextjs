import { getDateTimeFormat } from "./datetime";

export const genClaimRefRewardSign = (userAddress: string) => {
  return `I want to claim referral reward for my address at ${userAddress.toLowerCase()}`;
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
  return `I want to buy box ${boxNumber} for my address at ${userAddress.toLowerCase()}. My txHash is ${txHash}`;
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

export const genBuyPackageSign = ({
  packageName,
  userAddress,
}: {
  packageName: string;
  userAddress: string;
}) => {
  return `I want to buy package ${packageName} for my address at ${userAddress.toLowerCase()}`;
};

export const genBuyChestSign = ({ userAddress }: { userAddress: string }) => {
  return `I want to buy itembox for my address at ${userAddress.toLowerCase()}`;
};

export const genBuyLuckyChestSign = ({
  userAddress,
  chestId,
}: {
  userAddress: string;
  chestId: string;
}) => {
  return `I want to purchase reward chest ${chestId} for my address at ${userAddress.toLowerCase()}`;
};

export const genDepositCryptoSign = ({
  userAddress,
  txHash,
}: {
  userAddress: string;
  txHash: string;
}) => {
  return `I want to deposit crypto into the system for my address at ${userAddress.toLowerCase()}. My txHash is ${txHash}`;
};

export const genApplyReferralSign = ({
  userAddress,
  referralCode,
}: {
  userAddress: string;
  referralCode: string;
}) => {
  return `I want to apply referral code ${referralCode} for my address at ${userAddress.toLowerCase()}`;
};

export const genDailyClaimSign = ({ userAddress }: { userAddress: string }) => {
  return `I want to claim daily reward for my address at ${userAddress.toLowerCase()} on ${getDateTimeFormat()}`;
};

export const genConnectionRequestSign = (userAddress: string) => {
  return `I want to authorize request for my wallet address at ${userAddress.toLowerCase()}`;
};
