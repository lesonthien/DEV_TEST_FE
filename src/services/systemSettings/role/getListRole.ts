import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { Role } from 'src/types/systemSettings/role';

export type Request = ListRequest;

export type Response = {
  data: import('src/types/paging').PagingDataResponse<Role>;
};

export const getListRole = createListFetcher<Role>(endpoints.SYSTEM_SETTINGS_GET_LIST_ROLE);

const useListRole = (request: Request) => {
  return useListQuery<Role>(endpoints.SYSTEM_SETTINGS_GET_LIST_ROLE, request);
};

export default useListRole;
