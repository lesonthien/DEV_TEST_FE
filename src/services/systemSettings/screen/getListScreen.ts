import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { ScreenRecord } from 'src/types/systemSettings/screen';

export type Request = ListRequest & {
  anceObj?: string;
};

export type Response = {
  data: import('src/types/paging').PagingDataResponse<ScreenRecord>;
};

export const getListScreen = createListFetcher<ScreenRecord>(endpoints.SYSTEM_SETTINGS_GET_LIST_SCREEN);

const useListScreen = (request: Request) => {
  return useListQuery<ScreenRecord>(endpoints.SYSTEM_SETTINGS_GET_LIST_SCREEN, request);
};

export default useListScreen;
