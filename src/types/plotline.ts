export enum PlotlineDetailTabType {
  Terrain = "terrain",
  Society = "society",
  Elite = "elite",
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
  tab: PlotlineDetailTabType;
  title: string;
  content: string[];
  variant: PlotVariantEnum;
  columns: PlotColumnEnum;
  image?: string;
};
