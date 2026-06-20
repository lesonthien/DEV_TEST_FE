import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { Destination } from 'src/types/managementTour/destination';

export type GetListRequest = ListRequest & {
  deptNo: string;
  startDate: string;
  destinationId?: string;
};

export type GetListResponse = {
  data: import('src/types/paging').PagingDataResponse<Destination>;
};

export const getListDestination = createListFetcher<Destination>(endpoints.MANAGEMENT_TOUR_GET_LIST_DESTINATION);

const useListDestination = (request: GetListRequest) => {
  return useListQuery<Destination>(endpoints.MANAGEMENT_TOUR_GET_LIST_DESTINATION, request);
};

export default useListDestination;
