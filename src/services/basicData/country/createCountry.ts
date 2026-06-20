import endpoints from 'src/services/endpoints';
import { createMutationFetcher, useCreateMutation } from 'src/services/shared';

export type RequestCreateCountry = {
  id: string;
  vietNamName: string;
  englishName: string;
  chineseName: string;
  userUpdate: string;
  timeUpdate: string;
};

export type ResponseCreateCountry = {
  data: Record<string, unknown>;
};

export const createCountry = createMutationFetcher<RequestCreateCountry>(endpoints.BASIC_DATA_CREATE_COUNTRY);

const useCreateCountry = () => {
  return useCreateMutation<RequestCreateCountry>(endpoints.BASIC_DATA_CREATE_COUNTRY);
};

export default useCreateCountry;
