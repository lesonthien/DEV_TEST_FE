import { internalApiInstance } from 'src/providers/authProvider';
import { useQuery } from '@tanstack/react-query';
import endpoints from 'src/services/endpoints';
import { ScreenRecord } from 'src/types/systemSettings/screen';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';

export type Request = PagingDataRequest & {
  anceObj?: string;
};

export type Response = {
  data: PagingDataResponse<ScreenRecord>;
};

export function getListScreen(request: Request): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.SYSTEM_SETTINGS_GET_LIST_SCREEN,
      ...request,
    },
  });
}

const useListScreen = (request: Request) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.SYSTEM_SETTINGS_GET_LIST_SCREEN, request],
    queryFn: () => getListScreen(request),
  });

  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useListScreen;
