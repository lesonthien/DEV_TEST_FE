import { useMutation } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type RequestDeleteBank = {
  id: string;
};

export type ResponseCreateBank = {
  data: {};
};

export function delteBank(request: RequestDeleteBank): Promise<RequestDeleteBank> {
  return internalApiInstance.delete(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: formatString(endpoints.BASIC_DATA_DELETE_BANK, { id: request.id }),
    },
  });
}

const useDeleteBank = () => {
  return useMutation({
    mutationFn: delteBank,
  });
};

export default useDeleteBank;
