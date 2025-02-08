import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type RequestCreateGift = {
  factNo: string;
  id: string;
  name: string;
  use: string;
  userUpdate: string;
  timeUpdate: string;
};

export type ResponseCreateGift = {
  data: {};
};

export function createGift(request: RequestCreateGift): Promise<ResponseCreateGift> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.BASIC_DATA_CREATE_GIFT,
    ...request,
  });
}

const useCreateGift = () => {
  return useMutation({
    mutationFn: createGift,
  });
};

export default useCreateGift;
