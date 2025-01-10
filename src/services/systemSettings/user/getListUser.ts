import { internalApiInstance } from 'src/providers/authProvider';
import { useQuery } from '@tanstack/react-query';
import endpoints from 'src/services/endpoints';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';
import { UserRecord } from 'src/types/user';

export type Request = PagingDataRequest & {};

export type Response = {
  data: PagingDataResponse<UserRecord>;
};

export function getListUser(request: Request): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.SYSTEM_SETTINGS_GET_LIST_USER,
      ...request,
    },
  });
}

const useListUser = (request: Request) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.SYSTEM_SETTINGS_GET_LIST_USER, request],
    queryFn: () => getListUser(request),
  });

  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useListUser;
