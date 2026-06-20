import endpoints from 'src/services/endpoints';
import { createUpdateFetcher, useUpdateMutation } from 'src/services/shared';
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

export const updateBank = createUpdateFetcher<Request>(endpoints.BASIC_DATA_UPDATE_BANK);

const useUpdateBank = () => {
  return useUpdateMutation<Request>(endpoints.BASIC_DATA_UPDATE_BANK);
};

export default useUpdateBank;
