import { useQuery } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { Tour } from 'src/types/managementTour/tour';
import { PagingDataResponse } from 'src/types/paging';

export type Request = {
  tourId: string;
};

export type Response = {
  data: PagingDataResponse<Tour>;
};

export function getDetailTour(request: Request): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: formatString(endpoints.MANAGEMENT_TOUR_GET_DETAIL_TOUR, { tourId: request.tourId }),
      tourId: request.tourId,
    },
  });
}

const useDetailTour = (request: Request) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.MANAGEMENT_TOUR_GET_DETAIL_TOUR, request],
    queryFn: () => getDetailTour(request),
  });
  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};

export default useDetailTour;
