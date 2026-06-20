import endpoints from 'src/services/endpoints';
import { useDeleteMutation } from 'src/services/shared';

export type RequestDeleteBank = {
  id: string;
};

const useDeleteBank = () => {
  return useDeleteMutation(endpoints.BASIC_DATA_DELETE_BANK);
};

export default useDeleteBank;
