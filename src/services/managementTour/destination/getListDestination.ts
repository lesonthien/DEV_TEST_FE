import { internalApiInstance } from 'src/providers/authProvider';
import { useQuery } from '@tanstack/react-query';
import endpoints from 'src/services/endpoints';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';
import { Destination } from 'src/types/managementTour/destination';

export type GetListRequest = PagingDataRequest & {
  factId: string;
  deptNo: string;
  branchId: string;
  startDate: string;
  destinationId?: string;
};

export type GetListResponse = {
  data: PagingDataResponse<Destination>;
};

export function getListDestination(request: GetListRequest): Promise<GetListResponse> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.GET_LIST_DESTINATION,
      ...request,
    },
  });
}

const useListDestination = (request: GetListRequest) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.GET_LIST_DESTINATION, request],
    queryFn: () => getListDestination(request),
  });

  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useListDestination;
