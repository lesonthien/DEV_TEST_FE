import { useMutation } from '@tanstack/react-query';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type RequestCreatePlannedSales = {
  factNo: string;
  deptNo: string;
  month: Date;
  planSale: number;
};

export type ResponseCreatePlannedSales = {
  data: {};
};

export function createPlannedSales(
  request: RequestCreatePlannedSales,
): Promise<ResponseCreatePlannedSales> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.BASIC_DATA_CREATE_PLANNED_SALES,
    ...request,
  });
}

const useCreatePlannedSales = () => {
  return useMutation({
    mutationFn: createPlannedSales,
  });
};

export default useCreatePlannedSales;
