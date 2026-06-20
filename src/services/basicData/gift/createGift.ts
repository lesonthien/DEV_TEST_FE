import endpoints from 'src/services/endpoints';
import { createMutationFetcher, useCreateMutation } from 'src/services/shared';

export type RequestCreateGift = {
  factNo: string;
  id: string;
  name: string;
  use: string;
  userUpdate: string;
  timeUpdate: string;
};

export type ResponseCreateGift = {
  data: Record<string, unknown>;
};

export const createGift = createMutationFetcher<RequestCreateGift>(endpoints.BASIC_DATA_CREATE_GIFT);

const useCreateGift = () => {
  return useCreateMutation<RequestCreateGift>(endpoints.BASIC_DATA_CREATE_GIFT);
};

export default useCreateGift;
