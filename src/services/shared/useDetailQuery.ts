import { useQuery } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type DetailRequest = {
  id: string;
};

export type DetailResponse<T> = {
  data: T;
};

export function createDetailFetcher<T>(endpoint: string) {
  return function fetchDetail(request: DetailRequest): Promise<DetailResponse<T>> {
    return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
      params: {
        url: formatString(endpoint, { id: request.id }),
      },
    });
  };
}

export function useDetailQuery<T>(endpoint: string, request: DetailRequest) {
  const fetchDetail = createDetailFetcher<T>(endpoint);

  const { data, ...others } = useQuery({
    queryKey: [endpoint, request],
    queryFn: () => fetchDetail(request),
  });

  return {
    data: data?.data,
    ...others,
  };
}
