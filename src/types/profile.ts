import {
  ICastleItem,
  ILegionItem,
  ISkillItem,
  StarFilterType,
} from "./character";
import { IDefaultTableResponse } from "./common";

export enum ACCEPTED_CURRENCY {
  USDT = "USDT",
  VPL = "VPL",
  WVPC = "WVPC",
  RUBY = "RUBY",
}
export enum DAILY_CHECKING_STATUS {
  SUCCESS = "success",
  PENDING = "pending",
  FAILED = "failed",
}
export enum BLOCKCHAIN_CALL_STATUS {
  SCHEDULED = "scheduled",
  EXECUTED = "executed",
  FAILED = "failed",
}
export enum BLOCKCHAIN_NETWORK {
  WEB2 = "web2",
  BSC = "bsc",
  VNC = "vnc",
}

export interface IProfileState {
  listNftOwn: Array<IProfileNftCard>;
  currentIndexChar: number;
  starFilterValue: StarFilterType;
  searchKeyword: string;
  swapToRuby: {
    vpc: number;
    ruby: number;
  };
  currentLevel: number;
  referralData: {
    totalMember: number;
    mainBranchRevenueTotal: number;
    externalBranchRevenueTotal: number;
  };
  isOpenComingSoonModal: boolean;
  userData: IUserData;
  triggerFetchUserBalance: string;
  triggerFetchClaimSummary: string;
  blessingHistory: IDefaultTableResponse<IDailyBlessingHistoryResponse>;
  blessingHistoryLoading: boolean;
}

export interface IProfileStateForData {
  listNftOwn?: Array<IProfileNftCard>;
  currentIndexChar?: number;
  starFilterValue?: StarFilterType;
  searchKeyword?: string;
  swapToRuby?: {
    vpc: number;
    ruby: number;
  };
  currentLevel?: number;
  referralData?: {
    totalMember: number;
    mainBranchRevenueTotal: number;
    externalBranchRevenueTotal: number;
  };
  isOpenComingSoonModal?: boolean;
  userData?: IUserData;
  triggerFetchUserBalance?: string;
  triggerFetchClaimSummary?: string;
  blessingHistory?: IDefaultTableResponse<IDailyBlessingHistoryResponse>;
  blessingHistoryLoading?: boolean;
}

export interface IProfileNftCard {
  id: string;
  name: string;
  level: number;
  biography: string;
  model: string;
  skills: Array<Partial<ISkillItem>>;
  legion: Array<Partial<ILegionItem>>;
  castle: ICastleItem;
  quantity: number;
}

export interface IUserData {
  username: string;
  idGame: string;
  level: string;
  walletAddress: string;
  rubyAmount: number;
  rubyReceived: number;
  maxClaimableAmount: number;
  claimedAmount: number;
}

export interface IDailyBlessingHistoryResponse {
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  id: number;
  userId: string;
  claimDate: string;
  amount: number;
  refCode: string;
  currency: string;
  status: string;
  metadata: unknown;
}
export enum BLOCKCHAIN_CALL_STATUS {
  SCHEDULED = "scheduled",
  EXECUTED = "executed",
  FAILED = "failed",
}
