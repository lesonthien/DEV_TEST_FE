import { useInfiniteQuery } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { FilterTourRequest, Tour } from 'src/types/managementTour/tour';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';

export type Request = PagingDataRequest & FilterTourRequest;
export type Response = {
  data: PagingDataResponse<Tour>;
};

export function getListTour(request: Request): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.MANAGEMENT_TOUR_GET_LIST_TOUR,
      ...request,
    },
  });
}

const useListTour = (request: Request) => {
  return useInfiniteQuery({
    queryKey: [endpoints.BASIC_DATA_GET_LIST_COUNTRY, request],
    queryFn: async ({ pageParam }) => {
      return await (
        await getListTour({ ...request, page: pageParam + 1 })
      ).data;
    },
    initialPageParam: 0,
    getNextPageParam: (_lastGroup, groups) => groups.length,
    refetchOnWindowFocus: true,
    refetchOnMount: true,
  });
};

export default useListTour;
