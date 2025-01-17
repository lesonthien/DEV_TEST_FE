import { internalApiInstance } from 'src/providers/authProvider';
import { useQuery } from '@tanstack/react-query';
import endpoints from 'src/services/endpoints';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';
import { FilterTourRequest, Tour } from 'src/types/managementTour/tour';

export type Request = PagingDataRequest & FilterTourRequest;
export type Response = {
  data: PagingDataResponse<Tour>;
};

export function getListTour(request: Request): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.GET_LIST_TOUR,
      ...request,
    },
  });
}

const useListTour = (request: Request) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.BASIC_DATA_GET_LIST_COUNTRY, request],
    queryFn: () => getListTour(request),
  });
  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useListTour;
