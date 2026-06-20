import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { ScreenRecord } from 'src/types/systemSettings/screen';

export type Request = ListRequest;

export type Response = {
  data: import('src/types/paging').PagingDataResponse<ScreenRecord>;
};

export const getListPlannedSales = createListFetcher<ScreenRecord>(endpoints.BASIC_DATA_GET_LIST_PLANNED_SALES);

const useListPlannedSales = (request: Request) => {
  return useListQuery<ScreenRecord>(endpoints.BASIC_DATA_GET_LIST_PLANNED_SALES, request);
};

export default useListPlannedSales;
