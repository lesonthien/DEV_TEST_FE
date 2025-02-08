import { useQuery } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { PagingDataRequest, PagingDataResponse } from 'src/types/paging';
import { ScreenRecord } from 'src/types/systemSettings/screen';

export type Request = PagingDataRequest & {};

export type Response = {
  data: PagingDataResponse<ScreenRecord>;
};

export function getListDept(request: Request): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.BASIC_DATA_GET_LIST_CUSTOMER_SOURCE,
      ...request,
    },
  });
}

const useListCustomerSource = (request: Request) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.BASIC_DATA_GET_LIST_CUSTOMER_SOURCE, request],
    queryFn: () => getListDept(request),
  });
  return {
    ...others,
    data: data?.data.rows || [],
    total: data?.data.total || 0,
  };
};

export default useListCustomerSource;
