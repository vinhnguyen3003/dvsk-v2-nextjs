export interface ILandingPageState {
  recruitmentInfoViewType: RecruitmentInfoViewType;
  currentInfoCard: number;
}

export interface ILandingPageStateForData {
  recruitmentInfoViewType?: RecruitmentInfoViewType;
  currentInfoCard?: number;
}
export enum RecruitmentInfoViewType {
  Left = "left",
  Right = "right",
  None = "none",
}
