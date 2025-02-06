import { createContext, useContext } from 'react';

import { State } from './actions';

export const SelectedScreenContext = createContext<State['selectedScreen']>(undefined);
export const useSelectedScreen = () => useContext(SelectedScreenContext);
