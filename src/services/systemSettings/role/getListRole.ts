import { internalApiInstance } from 'src/providers/authProvider';
import { useQuery } from '@tanstack/react-query';
import endpoints from 'src/services/endpoints';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';
import { Role } from 'src/types/systemSettings/role';

export type Request = PagingDataRequest & {};

export type Response = {
  data: PagingDataResponse<Role>;
};

export function getListRole(request: Request): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.SYSTEM_SETTINGS_GET_LIST_ROLE,
      ...request,
    },
  });
}

const useListRole = (request: Request) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.SYSTEM_SETTINGS_GET_LIST_ROLE, request],
    queryFn: () => getListRole(request),
  });

  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useListRole;
