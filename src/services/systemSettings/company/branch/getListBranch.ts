import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { Branch } from 'src/types/systemSettings/company';

export type GetListRequest = ListRequest & {
  factNo?: string;
};

export type GetListResponse = {
  data: import('src/types/paging').PagingDataResponse<Branch>;
};

export const getListBranch = createListFetcher<Branch>(endpoints.SYSTEM_SETTINGS_GET_LIST_COMPANY_BRANCH);

const useListBranch = (request: GetListRequest) => {
  return useListQuery<Branch>(endpoints.SYSTEM_SETTINGS_GET_LIST_COMPANY_BRANCH, request);
};

export default useListBranch;
