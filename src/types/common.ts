export interface IDefaultTableResponse<T> {
  rows: Array<T>;
  total: number;
  offset: number;
  limit: number;
}
