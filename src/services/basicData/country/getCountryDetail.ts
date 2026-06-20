import endpoints from 'src/services/endpoints';
import { createListFetcher, ListRequest, useListQuery } from 'src/services/shared';
import { Country } from 'src/types/basicData/country';

export type Request = ListRequest;

export type Response = {
  data: import('src/types/paging').PagingDataResponse<Country>;
};

export const getCountryDetail = createListFetcher<Country>(endpoints.BASIC_DATA_GET_LIST_COUNTRY);

const useListCountry = (request: Request) => {
  return useListQuery<Country>(endpoints.BASIC_DATA_GET_LIST_COUNTRY, request);
};

export default useListCountry;
