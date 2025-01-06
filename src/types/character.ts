export interface ICharacterState {
  isOpenCommingSoon: boolean;
  searchKeyword: string;
  starFilterValue: StarFilterType;
  characterInformation: ICharacterItem;
}

export interface ICharacterStateForData {
  isOpenCommingSoon?: boolean;
  searchKeyword?: string;
  starFilterValue?: StarFilterType;
  characterInformation?: ICharacterItem;
}

export interface ICharacterItem {
  id: string;
  name: string;
  level: number;
  biography: string;
  model: string;
  skills: Array<ISkillItem>;
  legion: Array<ILegionItem>;
  castle: ICastleItem;
}

export interface ICastleItem {
  name: string;
  description: string;
  image: string;
}
export interface ILegionItem {
  name: string;
  image: string;
}
export interface ISkillItem {
  name: string;
  description: string;
  image: string;
}

export enum StarFilterType {
  All = "all",
  Five = "5",
  Four = "4",
  Three = "3",
  Two = "2",
}
