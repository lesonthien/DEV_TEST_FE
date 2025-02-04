import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { QueryObserverResult } from '@tanstack/react-query';

import { API, Actions, ActionsTypes, RefetchFunction, State } from './actions';
import { DataContext, LoadingContext, RefreshDataContext } from './hooksContext';
import { Data } from './types';

const initialState: State = {
  data: {
    rows: [],
    total: 0,
  },
  refreshData: () => Promise.resolve({} as QueryObserverResult<any, Error>),
  loading: false,
};

const reducer = (state: State, action: Actions): State => {
  switch (action.type) {
    case ActionsTypes.ON_UPDATE_DATA: {
      return { ...state, data: action.payload };
    }
    case ActionsTypes.ON_REFRESH_DATA: {
      return { ...state, refreshData: action.payload };
    }
    case ActionsTypes.UPDATE_LOADING:
      return { ...state, loading: action.payload };

    default:
      return state;
  }
};

const APIContext = createContext<API>({} as API);

export const DataContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, {
    ...initialState,
  });

  const actionContext: API = useMemo(() => {
    const onUpdateData = (payload: Data) => {
      dispatch({ type: ActionsTypes.ON_UPDATE_DATA, payload });
    };

    const onSetFunctionRefreshData = (payload: RefetchFunction) => {
      dispatch({ type: ActionsTypes.ON_REFRESH_DATA, payload });
    };

    const onUpdateLoading = (payload: boolean) => {
      dispatch({ type: ActionsTypes.UPDATE_LOADING, payload });
    };

    return {
      onUpdateData,
      onSetFunctionRefreshData,
      onUpdateLoading,
    };
  }, []);

  return (
    <APIContext.Provider value={actionContext}>
      <RefreshDataContext.Provider value={state.refreshData}>
        <DataContext.Provider value={{ rows: state.data.rows, total: state.data.total }}>
          <LoadingContext.Provider value={state.loading}>{children}</LoadingContext.Provider>
        </DataContext.Provider>
      </RefreshDataContext.Provider>
    </APIContext.Provider>
  );
};

export const useAPIDataContext = () => useContext(APIContext);
