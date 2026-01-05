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
  phase?: CharacterPhaseType;
  name: string;
  level: number;
  biography: string[];
  model: string;
  skills: Array<Partial<ISkillItem>>;
  legion: Array<Partial<ILegionItem>>;
  castle: Partial<ICastleItem>;
  background?: string;
}

export interface ICastleItem {
  label: string;
  description: string;
  image: string;
  name: string;
}
export interface ILegionItem {
  label: string;
  image: string;
}
export interface ISkillItem {
  label: string;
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

export enum CharacterPhaseType {
  Phase1 = "phase-1",
  Phase2 = "phase-2",
}

export enum CastleName {
  TayQuangThanh = "tay-quang-thanh",
  ThanLongThanh = "than-long-thanh",
  LeHoaThanh = "le-hoa-thanh",
  HoaPhuongThanh = "hoa-phuong-thanh",
}
