import React, { useReducer } from 'react';
import { Tour } from 'src/types/managementTour/tour';

import { State } from './actions';
import { TourDetailContext } from './hooksContext';

const initialState: State = {
  tourDetail: {} as Tour,
};

const reducer = (state: State): State => {
  return state;
};

export const TourDetailContextProvider: React.FC<{
  children: React.ReactNode;
  tourDetail: Tour;
}> = ({ children, tourDetail }) => {
  const [state] = useReducer(reducer, {
    ...initialState,
    tourDetail,
  });

  return (
    <TourDetailContext.Provider value={state.tourDetail}>{children}</TourDetailContext.Provider>
  );
};
