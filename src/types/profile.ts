import {
  ICastleItem,
  ILegionItem,
  ISkillItem,
  CharacterPhaseType,
  StarFilterType,
} from "./character";
import { IDefaultTableResponse } from "./common";

export enum ACCEPTED_CURRENCY {
  USDT = "usdt",
  VPL = "vpl",
  WVPC = "wvpc",
  RUBY = "ruby",
  USDV = "usdv",
}
export enum BLOCKCHAIN_NETWORK {
  WEB2 = "web2",
  BSC = "bsc",
  VNC = "vnc",
}
export enum SYSTEM_CONFIG {
  DEPOSIT = "deposit",
}
export enum COMMISSION_LEVEL {
  LEVEL_1 = 1,
  LEVEL_2 = 2,
  LEVEL_3 = 3,
  LEVEL_4 = 4,
  LEVEL_5 = 5,
}
export enum COMMISSION_REWARD_TYPE {
  ROOKIE = "rookie",
  LEADER = "leader",
}

export interface DepositConfig {
  depositEnabled: boolean;
  wvpc2rubyRate: number;
}

export interface IProfileState {
  listNftOwn: Array<IProfileNftCard>;
  currentIndexChar: number;
  starFilterValue: StarFilterType;
  phaseFilterValue: CharacterPhaseType;
  searchKeyword: string;
  swapToRuby: {
    input: number;
    output: number;
  };
  currentLevel: number;
  commissionData: ICommissionData;
  commissionDataLoading: boolean;
  isOpenComingSoonModal: boolean;
  userData: IUserData;
  triggerFetchUserBalance: string;
  triggerFetchClaimSummary: string;
  triggerFetchPurchaseSummary: string;
  blessingHistory: IDefaultTableResponse<IDailyBlessingHistoryResponse>;
  blessingHistoryLoading: boolean;
  verifyTxHash: string;
  swapRubyLoading: boolean;
  depositRubyHistory: IDefaultTableResponse<IDepositRubyHistoryResponse>;
  depositRubyHistoryLoading: boolean;
  systemConfig: Array<ISystemConfig>;
  rewardHistory: IDefaultTableResponse<IRewardHistoryResponse>;
  rewardHistoryLoading: boolean;
  invitationHistory: IDefaultTableResponse<IInvitationHistoryResponse>;
  invitationHistoryLoading: boolean;
  branchManagement: IBranchManagementResponse;
  branchManagementLoading: boolean;
  branchManagementSearchKeyword: string;
  scrolledElement: string;
  wvpcToRubyRate: number;
  swapSelectedCurrency: ACCEPTED_CURRENCY;
}

export interface IProfileStateForData {
  listNftOwn?: Array<IProfileNftCard>;
  currentIndexChar?: number;
  starFilterValue?: StarFilterType;
  phaseFilterValue?: CharacterPhaseType;
  searchKeyword?: string;
  swapToRuby?: {
    input: number;
    output: number;
  };
  currentLevel?: number;
  commissionData?: ICommissionData;
  commissionDataLoading?: boolean;
  isOpenComingSoonModal?: boolean;
  userData?: IUserData;
  triggerFetchUserBalance?: string;
  triggerFetchClaimSummary?: string;
  triggerFetchPurchaseSummary?: string;
  blessingHistory?: IDefaultTableResponse<IDailyBlessingHistoryResponse>;
  blessingHistoryLoading?: boolean;
  verifyTxHash?: string;
  swapRubyLoading?: boolean;
  depositRubyHistory?: IDefaultTableResponse<IDepositRubyHistoryResponse>;
  depositRubyHistoryLoading?: boolean;
  systemConfig?: Array<ISystemConfig>;
  rewardHistory?: IDefaultTableResponse<IRewardHistoryResponse>;
  rewardHistoryLoading?: boolean;
  invitationHistory?: IDefaultTableResponse<IInvitationHistoryResponse>;
  invitationHistoryLoading?: boolean;
  branchManagement?: IBranchManagementResponse;
  branchManagementLoading?: boolean;
  branchManagementSearchKeyword?: string;
  scrolledElement?: string;
  wvpcToRubyRate?: number;
  swapSelectedCurrency?: ACCEPTED_CURRENCY;
}

export interface IProfileNftCard {
  id: string;
  phase: CharacterPhaseType;
  name: string;
  level: number;
  biography: string[];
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
  rubyAmount: number;
  maxClaimableAmount: number;
  claimedAmount: number;
  spentAmount: number;
}

export interface IBranchData {
  userId: string;
  totalBranchesCount: number;
  totalSpent: number;
  totalBranchSpent: number;
  vipLevel: number;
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

export interface IDepositRubyHistoryResponse {
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  id: string;
  userId: string;
  txHash: string;
  amount: number;
  currency: string;
  topupAmount: number;
  topupCurrency: string;
  refCode: string;
  status: string;
  fromNetwork: string;
  metadata: {
    exchangeRate: number;
  };
}

export interface ISystemConfig {
  createdAt: string;
  updatedAt: string;
  name: SYSTEM_CONFIG;
  metadata: DepositConfig;
}

export interface IRewardHistoryResponse {
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  id: number;
  buyerId: string;
  rewardUserId: string;
  amount: number;
  commissionLevel: number;
  commissionPercentage: number;
  commissionBuyer: {
    email: string;
    id: string;
    username: string;
  };
  refCode: string;
  type: string;
  currency: ACCEPTED_CURRENCY;
  status: string;
  metadata: unknown;
}

export interface IInvitationHistoryResponse {
  username: string;
  createdAt: string;
  code: string;
  referrerCode: string;
  email: string;
}

export interface IBranchManagementResponse {
  userId: string;
  totalBranchesCount: number;
  totalSpent: number;
  totalBranchSpent: number;
  vipLevel: number;
  f1BranchData: Array<IBranchData>;
}
export interface ICommissionData {
  totalCommissionAmount: number;
  f1Count: number;
  leaderBranchSales: number;
  otherBranchSales: number;
  f1LeaderBoard: Array<IF1LeaderBoardItem>;
}

export interface IF1LeaderBoardItem {
  userId: string;
  totalSpent: number;
  username: string;
}

export enum LeaderCommissionLevel {
  None = 0,
  TriPhu = 6,
  PhuDoan = 7,
  TriHuyen = 8,
  TongDoc = 9,
}
