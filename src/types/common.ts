export interface IDefaultTableResponse<T> {
  rows: Array<T>;
  total: number;
  offset: number;
  limit: number;
}

export interface ErrorType {
  message: string;
  errorCode: string;
}

export enum APP_WALLET {
  GENERAL = "general",
  LEGACY = "legacy",
}
