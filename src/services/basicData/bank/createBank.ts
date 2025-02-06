import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type RequestCreateBank = {
  factNo: string;
  id: string;
  name: string;
  use: string;
  dateStop: string;
};

export type ResponseCreateBank = {
  data: {};
};

export function createBank(request: RequestCreateBank): Promise<ResponseCreateBank> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.BASIC_DATA_CREATE_BANK,
    ...request,
  });
}

const useCreateBank = () => {
  return useMutation({
    mutationFn: createBank,
  });
};

export default useCreateBank;
