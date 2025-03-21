import { LeaderCommissionLevel } from "@/types/profile";

export const convertVipLevelResToCurrLevel = (level: LeaderCommissionLevel) => {
  switch (level) {
    case LeaderCommissionLevel.None:
      return 1;
    case LeaderCommissionLevel.TriPhu:
      return 2;
    case LeaderCommissionLevel.PhuDoan:
      return 3;
    case LeaderCommissionLevel.TriHuyen:
      return 4;
    case LeaderCommissionLevel.TongDoc:
      return 5;
    default:
      return 1;
  }
};
