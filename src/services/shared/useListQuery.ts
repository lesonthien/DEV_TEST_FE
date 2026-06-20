import { useQuery } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';

export type ListResponse<T> = {
  data: PagingDataResponse<T>;
};

export type ListRequest = PagingDataRequest & Record<string, unknown>;

export function createListFetcher<T>(endpoint: string) {
  return function fetchList(request: ListRequest): Promise<ListResponse<T>> {
    return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
      params: {
        url: endpoint,
        ...request,
      },
    });
  };
}

export function useListQuery<T>(endpoint: string, request: ListRequest) {
  const fetchList = createListFetcher<T>(endpoint);

  const { data, ...others } = useQuery({
    queryKey: [endpoint, request],
    queryFn: () => fetchList(request),
  });

  return {
    ...others,
    data: data?.data.rows || [],
    total: data?.data.total || 0,
  };
}
