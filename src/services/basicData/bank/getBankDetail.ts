import { useQuery } from '@tanstack/react-query';
import { formatString } from 'src/libs/utils';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';
import { Bank } from 'src/types/basicData/bank';

export type Request = {
  id: string;
};

export type Response = {
  data: Bank;
};

export function getBankDetail(request: Request): Promise<Response> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: formatString(endpoints.BASIC_DATA_GET_DETAIL_BANK, { id: request.id }),
    },
  });
}

const useBankDetail = (request: Request) => {
  const { data, ...others } = useQuery({
    queryKey: [endpoints.BASIC_DATA_GET_DETAIL_BANK, request],
    queryFn: () => getBankDetail(request),
  });

  return {
    data: data?.data,
    ...others,
  };
};

export default useBankDetail;
