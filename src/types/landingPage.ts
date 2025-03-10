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

export interface IRoadmapItem {
  year: string;
  data: Array<{
    title: string;
    content: Array<string>;
    image: string;
    thumbnailImage: string;
  }>;
}
