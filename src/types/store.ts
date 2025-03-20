import { IDefaultTableResponse } from "./common";

export interface IBuyPackageMetadata {
  id: string;
  name: string;
  type: string;
  price: number;
  currency: string;
  metadata: unknown;
  createdAt: string;
  deletedAt: string | null;
  updatedAt: string;
}
export interface IBuyPackagesHistoryResponse {
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  id: string;
  userId: string;
  name: string;
  type: string;
  refCode: string;
  currency: string;
  status: string;
  metadata: IBuyPackageMetadata;
  amount: number;
}
export interface IStoreState {
  isOpenComingSoonModal: boolean;
  packageList: IPackage[];
  fetchPackageListLoading: boolean;
  buyPackageHistory: IDefaultTableResponse<IBuyPackagesHistoryResponse>;
  chestPurchaseHistory: IDefaultTableResponse<IChestPurchaseHistoryResponse>; // Add this line
  filterBy: {
    name: string;
    status: string;
    openStatus: string;
  };
  allowBuyMilitaryPackages: boolean;
  allowMerchantPackages: boolean;
}

export interface IStoreStateForData {
  isOpenComingSoonModal?: boolean;
  packageList?: IPackage[];
  fetchPackageListLoading?: boolean;
  buyPackageHistory?: IDefaultTableResponse<IBuyPackagesHistoryResponse>;
  chestPurchaseHistory?: IDefaultTableResponse<IChestPurchaseHistoryResponse>;
  filterBy?: {
    name: string;
    status: string;
    openStatus: string;
  };
  allowBuyMilitaryPackages?: boolean;
  allowMerchantPackages?: boolean;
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
  imageBg?: string;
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
export enum PACKAGE_PURCHASE_STATUS {
  SUCCESS = "purchased",
  PURCHASE_FAILED = "purchased_failed",
  PENDING = "pending",
}

export interface IChestPurchaseHistoryResponse {
  id: string;
  captchaToken: string;
  userAddress: string;
  status: string;
  openStatus: string;
  packageName: PackageName; // Thêm dòng này
  createdAt: string;
  updatedAt: string;
  deletedAt: string | null;
  name: string;
  userId: string;
  refCode: string;
  currency: string;
}
