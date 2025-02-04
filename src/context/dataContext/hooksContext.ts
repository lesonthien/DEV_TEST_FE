import { createContext, useContext } from 'react';
import { QueryObserverResult } from '@tanstack/react-query';

import { State } from './actions';

export const DataContext = createContext<State['data']>({
  rows: [],
  total: 0,
});
export const useData = () => useContext(DataContext);

// eslint-disable-next-line max-len
export const RefreshDataContext = createContext<State['refreshData']>(() =>
  Promise.resolve({} as QueryObserverResult<any, Error>),
);
export const useRefreshData = () => useContext(RefreshDataContext);

export const LoadingContext = createContext<State['loading']>(false);
export const useLoading = () => useContext(LoadingContext);
