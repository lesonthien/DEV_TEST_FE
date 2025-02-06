import { createContext, useContext } from 'react';
import { Tour } from 'src/types/managementTour/tour';

import { State } from './actions';

export const TourDetailContext = createContext<State['tourDetail']>({} as Tour);
export const useTourDetailContext = () => useContext(TourDetailContext);
