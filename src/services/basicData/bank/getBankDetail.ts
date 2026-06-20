import endpoints from 'src/services/endpoints';
import { useDetailQuery } from 'src/services/shared';
import { Bank } from 'src/types/basicData/bank';

export type Request = {
  id: string;
};

export type Response = {
  data: Bank;
};

const useBankDetail = (request: Request) => {
  return useDetailQuery<Bank>(endpoints.BASIC_DATA_GET_DETAIL_BANK, request);
};

export default useBankDetail;
