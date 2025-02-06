import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type RequestDeleteBank = {
  factNo: string;
  id: string;  
};

export type ResponseCreateBank = {
  data: {};
};

export function delteBank(request: RequestDeleteBank): Promise<RequestDeleteBank> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.BASIC_DATA_CREATE_BANK,
    ...request,
  });
}

const useDeleteBank = () => {
  return useMutation({
    mutationFn: delteBank,
  });
};

export default useDeleteBank;
