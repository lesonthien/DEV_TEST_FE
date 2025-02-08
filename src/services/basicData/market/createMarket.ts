import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type RequestCreateMarket = {
  factNo: string;
  id: string;
  name: string;
  use: string;
  userUpdate: string;
  timeUpdate: string;
};

export type ResponseCreateMarket = {
  data: {};
};

export function createMarket(request: RequestCreateMarket): Promise<ResponseCreateMarket> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.BASIC_DATA_CREATE_MARKET,
    ...request,
  });
}

const useCreateMarket = () => {
  return useMutation({
    mutationFn: createMarket,
  });
};

export default useCreateMarket;
