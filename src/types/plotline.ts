export enum PlotlineDetailTabType {
  Terrain = "terrain",
  Society = "society",
  Role = "role",
  BorderGuard = "borderGuard",
}

export enum PlotVariantEnum {
  Primary = "primary",
  Secondary = "secondary",
}

export enum PlotColumnEnum {
  Column_1 = 1,
  Column_2 = 2,
}

export type PlotSection = {
  tab: string;
  title: string;
  content: string[];
  variant?: PlotVariantEnum;
  columns?: PlotColumnEnum;
};
