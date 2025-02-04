import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
export type RequestCreateCountry = {
  id: string;
  vietNamName: string;
  englishName: string;
  chineseName: string;
  userUpdate: string;
  timeUpdate: string;
};

export type ResponseCreateCountry = {
  data: {};
};

export function createCountry(request: RequestCreateCountry): Promise<ResponseCreateCountry> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.BASIC_DATA_CREATE_COUNTRY,
    ...request,
  });
}

const useCreateCountry = () => {
  return useMutation({
    mutationFn: createCountry,
  });
};
export default useCreateCountry;
