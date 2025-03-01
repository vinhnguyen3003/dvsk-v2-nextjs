export interface ILandingPageState {
  recruitmentInfoViewType: RecruitmentInfoViewType;
}

export interface ILandingPageStateForData {
  recruitmentInfoViewType?: RecruitmentInfoViewType;
}
export enum RecruitmentInfoViewType {
  Left = "left",
  Right = "right",
  None = "none",
}
