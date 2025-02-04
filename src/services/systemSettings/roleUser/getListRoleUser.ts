import { useQuery } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';
import { Role } from 'src/types/systemSettings/role';

export type Request = PagingDataRequest & {};

export type Response = {
  data: PagingDataResponse<Role>;
};

export function getListRoleUser(request: Request): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.SYSTEM_SETTINGS_GET_LIST_ROLE_USER,
      ...request,
    },
  });
}

const useListRoleUser = (request: Request) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.SYSTEM_SETTINGS_GET_LIST_ROLE_USER, request],
    queryFn: () => getListRoleUser(request),
  });

  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useListRoleUser;
