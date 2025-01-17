import { internalApiInstance } from 'src/providers/authProvider';
import { useQuery } from '@tanstack/react-query';
import endpoints from 'src/services/endpoints';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';
import { Branch } from 'src/types/systemSettings/company';

export type GetListRequest = PagingDataRequest & {
  factNo?: string;
};

export type GetListResponse = {
  data: PagingDataResponse<Branch>;
};

export function getListBranch(request: GetListRequest): Promise<GetListResponse> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.SYSTEM_SETTINGS_GET_LIST_COMPANY_BRANCH,
      ...request,
    },
  });
}

const useListBranch = (request: GetListRequest) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.SYSTEM_SETTINGS_GET_LIST_COMPANY_BRANCH, request],
    queryFn: () => getListBranch(request),
  });

  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useListBranch;
