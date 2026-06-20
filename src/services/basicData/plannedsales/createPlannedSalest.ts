import endpoints from 'src/services/endpoints';
import { createMutationFetcher, useCreateMutation } from 'src/services/shared';

export type RequestCreatePlannedSales = {
  factNo: string;
  deptNo: string;
  month: Date;
  planSale: number;
};

export type ResponseCreatePlannedSales = {
  data: Record<string, unknown>;
};

export const createPlannedSales = createMutationFetcher<RequestCreatePlannedSales>(
  endpoints.BASIC_DATA_CREATE_PLANNED_SALES,
);

const useCreatePlannedSales = () => {
  return useCreateMutation<RequestCreatePlannedSales>(endpoints.BASIC_DATA_CREATE_PLANNED_SALES);
};

export default useCreatePlannedSales;
