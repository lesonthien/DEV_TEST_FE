import { useQuery } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { Destination } from 'src/types/managementTour/destination';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';

export type GetListRequest = PagingDataRequest & {
  deptNo: string;
  startDate: string;
  destinationId?: string;
};

export type GetListResponse = {
  data: PagingDataResponse<Destination>;
};

export function getListDestination(request: GetListRequest): Promise<GetListResponse> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.MANAGEMENT_TOUR_GET_LIST_DESTINATION,
      ...request,
    },
  });
}

const useListDestination = (request: GetListRequest) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.MANAGEMENT_TOUR_GET_LIST_DESTINATION, request],
    queryFn: () => getListDestination(request),
  });

  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useListDestination;
