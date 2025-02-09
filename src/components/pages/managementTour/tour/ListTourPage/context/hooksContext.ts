import { createContext, useContext } from 'react';

import { State } from './actions';

export const TourCopyContext = createContext<State['tourCopy']>(undefined);
export const useTourCopyContext = () => useContext(TourCopyContext);

export const TourCutContext = createContext<State['tourCut']>(undefined);
export const useTourCutContext = () => useContext(TourCutContext);

export const TourClickOpenDetailContext = createContext<State['tourCut']>(undefined);
export const useTourClickOpenDetailContext = () => useContext(TourClickOpenDetailContext);
