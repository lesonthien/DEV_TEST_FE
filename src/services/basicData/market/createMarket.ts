import endpoints from 'src/services/endpoints';
import { createMutationFetcher, useCreateMutation } from 'src/services/shared';

export type RequestCreateMarket = {
  factNo: string;
  id: string;
  name: string;
  use: string;
  userUpdate: string;
  timeUpdate: string;
};

export type ResponseCreateMarket = {
  data: Record<string, unknown>;
};

export const createMarket = createMutationFetcher<RequestCreateMarket>(endpoints.BASIC_DATA_CREATE_MARKET);

const useCreateMarket = () => {
  return useCreateMutation<RequestCreateMarket>(endpoints.BASIC_DATA_CREATE_MARKET);
};

export default useCreateMarket;
