import React, { createContext, useContext, useMemo, useReducer } from 'react';
import { PermissionContext } from './hooksContext';
import { API, Actions, ActionsTypes, State } from './actions';
import { ActionEnum, ActionForModules, ModulesName, Permission, UserRole } from 'src/types/user';

export const SELLER_PERMISSION = {
  role: UserRole.SELLER,
  permissions: [],
};

export const ADMIN_PERMISSION = {
  role: UserRole.ADMIN,
  permissions: [
    {
      module: ModulesName.SYSTEM_SETTINGS_PERMISSIONS,
      actions: [ActionEnum.CREATE, ActionEnum.UPDATE, ActionEnum.DELETE],
    },
  ],
};

export const SUPER_ADMIN_PERMISSION = {
  role: UserRole.SUPER_ADMIN,
  permissions: [
    { module: ModulesName.DASHBOARD, actions: ActionForModules.ALL },
    {
      module: ModulesName.SYSTEM_SETTINGS,
      actions: ActionForModules.ALL,
    },
    {
      module: ModulesName.SYSTEM_SETTINGS_PERMISSIONS,
      actions: ActionForModules.ALL,
    },
    {
      module: ModulesName.SYSTEM_SETTINGS_LIST_COMPANYS,
      actions: ActionForModules.ALL,
    },
    {
      module: ModulesName.SYSTEM_SETTINGS_SCREENS,
      actions: ActionForModules.ALL,
    },
    {
      module: ModulesName.SYSTEM_SETTINGS_LOGS,
      actions: ActionForModules.ALL,
    },
    {
      module: ModulesName.SYSTEM_SETTINGS_ROLES,
      actions: ActionForModules.ALL,
    },
    {
      module: ModulesName.SYSTEM_SETTINGS_ROLE_USERS,
      actions: ActionForModules.ALL,
    },
  ],
};

const initialState: State = {
  permission: SUPER_ADMIN_PERMISSION,
};

const reducer = (state: State, action: Actions): State => {
  switch (action.type) {
    case ActionsTypes.ON_UPDATE_PERMISSION:
      return {
        ...state,
        permission: action.payload,
      };

    default:
      return state;
  }
};

const APIContext = createContext<API>({} as API);
export const usePermissionAPIContext = () => useContext(APIContext);

export const PermissionContextProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, {
    ...initialState,
  });

  const actionContext: API = useMemo(() => {
    const onUpdatePermission = (payload: Permission) => {
      dispatch({ type: ActionsTypes.ON_UPDATE_PERMISSION, payload });
    };

    return {
      onUpdatePermission,
    };
  }, []);

  return (
    <APIContext.Provider value={actionContext}>
      <PermissionContext.Provider value={state.permission}>{children}</PermissionContext.Provider>
    </APIContext.Provider>
  );
};
