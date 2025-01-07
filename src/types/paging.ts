export type PagingDataResponse<T> = {
  rows: T[];
  limit: number;
  page: number;
  total: number;
};

export type PagingDataRequest = {
  limit: number;
  page: number;
};
