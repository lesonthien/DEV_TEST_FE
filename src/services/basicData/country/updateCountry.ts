import { useMutation } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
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

export function updateCountry(request: RequestCreateCountry): Promise<ResponseCreateCountry> {
  return internalApiInstance.patch(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: formatString(endpoints.BASIC_DATA_UPDATE_COUNTRY, { id: request.id }),
    ...request,
  });
}

const useUpdateCountry = () => {
  return useMutation({
    mutationFn: updateCountry,
  });
};
export default useUpdateCountry;
