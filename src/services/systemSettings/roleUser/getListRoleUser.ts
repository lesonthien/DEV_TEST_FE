import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { Role } from 'src/types/systemSettings/role';

export type Request = ListRequest;

export type Response = {
  data: import('src/types/paging').PagingDataResponse<Role>;
};

export const getListRoleUser = createListFetcher<Role>(endpoints.SYSTEM_SETTINGS_GET_LIST_ROLE_USER);

const useListRoleUser = (request: Request) => {
  return useListQuery<Role>(endpoints.SYSTEM_SETTINGS_GET_LIST_ROLE_USER, request);
};

export default useListRoleUser;
