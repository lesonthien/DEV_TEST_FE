import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { ScreenRecord } from 'src/types/systemSettings/screen';

export type Request = ListRequest;

export type Response = {
  data: import('src/types/paging').PagingDataResponse<ScreenRecord>;
};

export const getListBank = createListFetcher<ScreenRecord>(endpoints.BASIC_DATA_GET_LIST_BANK);

const useListBank = (request: Request) => {
  return useListQuery<ScreenRecord>(endpoints.BASIC_DATA_CREATE_BANK, request);
};

export default useListBank;
