import { createContext, useContext } from 'react';

import { State } from './actions';

export const TourCopyContext = createContext<State['tourCopy']>(undefined);
export const useTourCopyContext = () => useContext(TourCopyContext);
