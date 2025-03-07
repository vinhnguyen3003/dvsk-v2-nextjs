export interface IStoreState {
  packageList: IPackage[];
  fetchPackageListLoading: boolean;
}

export interface IStoreStateForData {
  packageList?: IPackage[];
  fetchPackageListLoading?: boolean;
}

export interface IPackage {
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  id: string;
  name: PackageName;
  price: number;
  currency: AcceptCurrency;
  type: PackageType;
  metadata: Record<string, string | number>;
}

export interface IStoreCardItem extends Partial<IPackage> {
  isChestCard?: boolean;
  isTraderCard?: boolean;
  currentRuby?: number;
  image?: string;
  description?: string;
  label?: string;
  imageGradientClassName?: string;
}

export enum PackageType {
  Card = "card",
}

export enum AcceptCurrency {
  Usdt = "USDT",
  Wvpc = "WVPC",
  Vpl = "VPL",
  Ruby = "RUBY",
}

export enum PackageName {
  MilitaryCard = "military_card",
  MerchantCard = "merchant_card",
  Chest = "chest",
}
