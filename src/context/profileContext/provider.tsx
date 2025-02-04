import React, { createContext, useContext, useEffect, useMemo, useReducer } from 'react';
import { UserProfile } from 'src/types/user';
import useProfile from 'src/services/auth/profile';
import { Box, Typography } from '@mui/material';
import Spinner from 'src/components/material/Spinner';

import { usePermissionAPIContext } from '../permissionContext/provider';
import { API, Actions, ActionsTypes, State } from './actions';
import { ProfileContext } from './hooksContext';

const initialState: State = {
  data: {
    loading: false,
    profile: undefined,
  },
};

const filterReducer = (state: State, action: Actions): State => {
  switch (action.type) {
    case ActionsTypes.ON_UPDATE_LOADING:
      return {
        ...state,
        data: {
          ...state.data,
          loading: action.payload,
        },
      };

    case ActionsTypes.ON_UPDATE_PROFILE:
      return {
        ...state,
        data: {
          ...state.data,
          profile: action.payload,
        },
      };

    default:
      return state;
  }
};

const ProfileAPIContext = createContext<API>({} as API);

export const ProfileContextProvider: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => {
  const [state, dispatch] = useReducer(filterReducer, {
    ...initialState,
  });

  const { mutation } = useProfile();

  const { onUpdatePermission } = usePermissionAPIContext();

  const actionContext: API = useMemo(() => {
    const onUpdateLoading = (payload: boolean) => {
      dispatch({ type: ActionsTypes.ON_UPDATE_LOADING, payload });
    };

    const onUpdateProfile = (payload: UserProfile) => {
      dispatch({ type: ActionsTypes.ON_UPDATE_PROFILE, payload });
      onUpdatePermission(payload.permission);
    };

    return {
      onUpdateLoading,
      onUpdateProfile,
    };
  }, [onUpdatePermission]);

  useEffect(() => {
    actionContext.onUpdateLoading(true);
    mutation().then((response) => {
      actionContext.onUpdateProfile({
        profile: {
          ...response.data,
        },
        permission: {
          permissions: response?.data?.permissions,
          role: response?.data?.role,
        },
      });
    });
  }, [actionContext, mutation]);

  if (!state.data.profile?.profile) {
    return (
      <Box display={'flex'} height={'100vh'} justifyContent={'center'} alignItems={'center'}>
        <Box display='grid' alignItems='center' gap={2}>
          <Box m='auto'>
            <Spinner />
          </Box>
          <Typography variant='h5' color='info'>
            Loading Seting Permission User
          </Typography>
        </Box>
      </Box>
    );
  }

  return (
    <ProfileAPIContext.Provider value={actionContext}>
      <ProfileContext.Provider value={state.data}>{children}</ProfileContext.Provider>
    </ProfileAPIContext.Provider>
  );
};

export const useProfileAPI = () => useContext(ProfileAPIContext);
