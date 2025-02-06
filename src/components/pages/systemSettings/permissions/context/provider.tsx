import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { ScreenRecord } from 'src/types/systemSettings/screen';

import { API, Actions, ActionsTypes, State } from './actions';
import { SelectedScreenContext } from './hooksContext';

const initialState: State = {
  selectedScreen: undefined,
};

const reducer = (state: State, action: Actions): State => {
  switch (action.type) {
    case ActionsTypes.ON_SELECTED_SCREEN: {
      return { ...state, selectedScreen: action.payload };
    }

    default:
      return state;
  }
};

const APIContext = createContext<API>({} as API);

export const ScreenContextProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(reducer, {
    ...initialState,
  });

  const actionContext: API = useMemo(() => {
    const onSelectedScreen = (payload: ScreenRecord) => {
      dispatch({ type: ActionsTypes.ON_SELECTED_SCREEN, payload });
    };

    return {
      onSelectedScreen,
    };
  }, []);

  return (
    <APIContext.Provider value={actionContext}>
      <SelectedScreenContext.Provider value={state.selectedScreen}>
        {children}
      </SelectedScreenContext.Provider>
    </APIContext.Provider>
  );
};

export const useAPIScreenContext = () => useContext(APIContext);
