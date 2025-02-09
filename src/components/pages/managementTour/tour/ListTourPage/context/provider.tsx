import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { Tour } from 'src/types/managementTour/tour';

import { API, Actions, ActionsTypes, State } from './actions';
import { TourClickOpenDetailContext, TourCopyContext, TourCutContext } from './hooksContext';

const initialState: State = {
  tourCopy: undefined,
};

const reducer = (state: State, action: Actions): State => {
  switch (action.type) {
    case ActionsTypes.ON_COPY_TOUR:
      return {
        ...state,
        tourCopy: action.payload,
        tourCut: null,
      };

    case ActionsTypes.ON_CUT_TOUR:
      return {
        ...state,
        tourCut: action.payload,
        tourCopy: null,
      };

    case ActionsTypes.ON_CLICK_TOUR_OPEN_DETAL:
      return {
        ...state,
        tourClickOpenDetail: action.payload,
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

    const onSetTourCut = (payload?: Tour | null) => {
      dispatch({ type: ActionsTypes.ON_CUT_TOUR, payload });
    };

    const onSetTourClickOpenDetail = (payload?: Tour | null) => {
      dispatch({ type: ActionsTypes.ON_CLICK_TOUR_OPEN_DETAL, payload });
    };

    return {
      onSetTourCopy,
      onSetTourCut,
      onSetTourClickOpenDetail,
    };
  }, []);

  return (
    <APIContext.Provider value={actionContext}>
      <TourCutContext.Provider value={state.tourCut}>
        <TourCopyContext.Provider value={state.tourCopy}>
          <TourClickOpenDetailContext.Provider value={state.tourClickOpenDetail}>
            {children}
          </TourClickOpenDetailContext.Provider>
        </TourCopyContext.Provider>
      </TourCutContext.Provider>
    </APIContext.Provider>
  );
};
