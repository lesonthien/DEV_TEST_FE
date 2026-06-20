import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { Company } from 'src/types/systemSettings/company';

export type GetListRequest = ListRequest;

export type GetListResponse = {
  data: import('src/types/paging').PagingDataResponse<Company>;
};

export const getListCompany = createListFetcher<Company>(endpoints.SYSTEM_SETTINGS_GET_LIST_COMPANY);

const useListCompany = (request: GetListRequest) => {
  return useListQuery<Company>(endpoints.SYSTEM_SETTINGS_GET_LIST_COMPANY, request);
};

export default useListCompany;
