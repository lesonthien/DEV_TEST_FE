import endpoints from 'src/services/endpoints';
import { useUpdateMutation } from 'src/services/shared';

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

const useUpdateCountry = () => {
  return useUpdateMutation<RequestCreateCountry>(endpoints.BASIC_DATA_UPDATE_COUNTRY);
};

export default useUpdateCountry;
