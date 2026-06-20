import endpoints from 'src/services/endpoints';
import { createMutationFetcher, useCreateMutation } from 'src/services/shared';

export type RequestCreateCustomerSource = {
  id: string;
  name: string;
  use: string;
  dateStop: string;
  userUpdate: string;
  timeUpdate: string;
  factNo: string;
};

export const createCustomerSource = createMutationFetcher<RequestCreateCustomerSource>(
  endpoints.BASIC_DATA_CREATE_CUSTOMER_SOURCE,
);

const useCreateCustomerSource = () => {
  return useCreateMutation<RequestCreateCustomerSource>(endpoints.BASIC_DATA_CREATE_CUSTOMER_SOURCE);
};

export default useCreateCustomerSource;
