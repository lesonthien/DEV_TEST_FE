import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { Company } from 'src/types/systemSettings/company';
export type RequestCreateCustomerSource = {
  id: string;
  name: string;
  use: string;
  dateStop: string;
  userUpdate: string;
  timeUpdate: string;
  factNo: string;  
};

export type ResponseCreateDept = {
  data: {};
};

export function createCustomerSource(request: RequestCreateCustomerSource): Promise<RequestCreateCustomerSource> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.BASIC_DATA_CREATE_CUSTOMER_SOURCE,
    ...request,
  });
}

const useCreateCustomerSource = () => {
  return useMutation({
    mutationFn: createCustomerSource,
  });
};

export default useCreateCustomerSource;
