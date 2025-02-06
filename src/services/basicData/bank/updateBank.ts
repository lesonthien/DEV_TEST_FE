import { useMutation } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { Bank } from 'src/types/basicData/bank';

export type Request = {
  id: string;
  name: string;
  use: string;
  dateStop: string;
};

export type Response = {
  data: Bank;
};

export function updateBank(request: Request): Promise<Response> {
  const { id, ...body } = request;
  return internalApiInstance.patch(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: formatString(endpoints.BASIC_DATA_UPDATE_BANK, { id }),
    ...body,
  });
}

const useUpdateBank = () => {
  return useMutation({
    mutationFn: updateBank,
  });
};

export default useUpdateBank;
