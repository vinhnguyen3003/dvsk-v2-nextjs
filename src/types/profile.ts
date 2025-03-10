import {
  ICastleItem,
  ILegionItem,
  ISkillItem,
  StarFilterType,
} from "./character";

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
}
