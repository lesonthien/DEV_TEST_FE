import { useQuery } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { Customer } from 'src/types/customer';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';

export type Request = PagingDataRequest & {
  tourId: string;
};

export type Response = {
  data: PagingDataResponse<Customer>;
};

export function getListCustomerTour(request: Request): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: formatString(endpoints.MANAGEMENT_TOUR_GET_CUSTOMER_ORDER_TOUR, {
        tourId: request.tourId,
      }),
      ...request,
    },
  });
}

export const useListCustomerOrderTour = (request: Request) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.MANAGEMENT_TOUR_GET_CUSTOMER_ORDER_TOUR, request],
    queryFn: () => getListCustomerTour(request),
  });
  return {
    data: data?.data.rows || [],
    total: data?.data.total || 0,
    ...others,
  };
};
