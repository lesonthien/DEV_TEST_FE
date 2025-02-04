import React, { createContext, useContext, useMemo, useReducer } from 'react';

import { Tour } from 'src/types/managementTour/tour';
import { API, Actions, ActionsTypes, State } from './actions';
import { TourCopyContext } from './hooksContext';

const initialState: State = {
  tourCopy: undefined,
};

const reducer = (state: State, action: Actions): State => {
  switch (action.type) {
    case ActionsTypes.ON_COPY_TOUR:
      return {
        ...state,
        tourCopy: action.payload,
      };

    default:
      return state;
  }
};

const APIContext = createContext<API>({} as API);
export const useAPITourListContext = () => useContext(APIContext);

export const TourListContextProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, {
    ...initialState,
  });

  const actionContext: API = useMemo(() => {
    const onSetTourCopy = (payload?: Tour | null) => {
      dispatch({ type: ActionsTypes.ON_COPY_TOUR, payload });
    };

    return {
      onSetTourCopy,
    };
  }, []);

  return (
    <APIContext.Provider value={actionContext}>
      <TourCopyContext.Provider value={state.tourCopy}>{children}</TourCopyContext.Provider>
    </APIContext.Provider>
  );
};
