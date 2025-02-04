import { useQuery } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';
import { Company } from 'src/types/systemSettings/company';

export type GetListRequest = PagingDataRequest & {};

export type GetListResponse = {
  data: PagingDataResponse<Company>;
};

export function getListCompany(request: GetListRequest): Promise<GetListResponse> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.SYSTEM_SETTINGS_GET_LIST_COMPANY,
      ...request,
    },
  });
}

const useListCompany = (request: GetListRequest) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.SYSTEM_SETTINGS_GET_LIST_COMPANY, request],
    queryFn: () => getListCompany(request),
  });

  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useListCompany;
