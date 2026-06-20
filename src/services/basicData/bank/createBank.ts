import endpoints from 'src/services/endpoints';
import { createMutationFetcher, useCreateMutation } from 'src/services/shared';

export type RequestCreateBank = {
  id: string;
  name: string;
  use: string;
  dateStop: string;
};

export type ResponseCreateBank = {
  data: Record<string, unknown>;
};

export const createBank = createMutationFetcher<RequestCreateBank>(endpoints.BASIC_DATA_CREATE_BANK);

const useCreateBank = () => {
  return useCreateMutation<RequestCreateBank>(endpoints.BASIC_DATA_CREATE_BANK);
};

export default useCreateBank;
