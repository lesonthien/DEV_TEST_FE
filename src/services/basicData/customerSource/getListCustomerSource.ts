import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { CustomerSource } from 'src/types/customer';

export type Request = ListRequest;

export type Response = {
  data: import('src/types/paging').PagingDataResponse<CustomerSource>;
};

export const getListCustomerSource = createListFetcher<CustomerSource>(
  endpoints.BASIC_DATA_GET_LIST_CUSTOMER_SOURCE,
);

const useListCustomerSource = (request: Request) => {
  return useListQuery<CustomerSource>(endpoints.BASIC_DATA_GET_LIST_CUSTOMER_SOURCE, request);
};

export default useListCustomerSource;
