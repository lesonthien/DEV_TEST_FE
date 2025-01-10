import { createContext, useContext } from 'react';
import { ScreenName } from 'src/types/user';

export interface State {
  module?: ScreenName;
}

export const ModuleContext = createContext<State['module']>(undefined);
export const useModuleContext = () => useContext(ModuleContext);
