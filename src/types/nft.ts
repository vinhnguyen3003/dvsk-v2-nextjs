import {
  ICastleItem,
  ILegionItem,
  ISkillItem,
  StarFilterType,
} from "./character";

export interface INftState {
  listNftOwn: Array<INftItem>;
  currentIndexChar: number;
  starFilterValue: StarFilterType;
  searchKeyword: string;
}

export interface INftStateForData {
  listNftOwn?: Array<INftItem>;
  currentIndexChar?: number;
  starFilterValue?: StarFilterType;
  searchKeyword?: string;
}

export interface INftItem {
  id: string;
  name: string;
  level: number;
  biography: string[];
  model: string;
  skills: Array<Partial<ISkillItem>>;
  legion: Array<Partial<ILegionItem>>;
  castle: ICastleItem;
  quantity: number;
}
