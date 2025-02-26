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
}

export interface IProfileNftCard {
  id: string;
  name: string;
  level: number;
  biography: string;
  model: string;
  skills: Array<ISkillItem>;
  legion: Array<ILegionItem>;
  castle: ICastleItem;
  quantity: number;
}
