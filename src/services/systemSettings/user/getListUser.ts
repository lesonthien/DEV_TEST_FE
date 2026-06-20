import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { UserRecord } from 'src/types/user';

export type Request = ListRequest;

export type Response = {
  data: import('src/types/paging').PagingDataResponse<UserRecord>;
};

export const getListUser = createListFetcher<UserRecord>(endpoints.SYSTEM_SETTINGS_GET_LIST_USER);

const useListUser = (request: Request) => {
  return useListQuery<UserRecord>(endpoints.SYSTEM_SETTINGS_GET_LIST_USER, request);
};

export default useListUser;
