import { internalApiInstance } from 'src/providers/authProvider';
import { useQuery } from '@tanstack/react-query';
import endpoints from 'src/services/endpoints';
import { ScreenRecord } from 'src/types/systemSettings/screen';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';

export type GetListScreenRequest = PagingDataRequest & {};

export type GetListScreenResponse = {
  data: PagingDataResponse<ScreenRecord>;
};

export function getListCompany(request: GetListScreenRequest): Promise<GetListScreenResponse> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.GET_LIST_COMPANY,
      ...request,
    },
  });
}

const useListCompany = (request: GetListScreenRequest) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.GET_LIST_COMPANY, request],
    queryFn: () => getListCompany(request),
  });

  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useListCompany;
