import { createContext, useContext } from 'react';

import { State } from './actions';

export const ProfileContext = createContext<State['data']>({
  profile: {
    permission: {
      permissions: [],
      role: '',
    },
    profile: {} as any,
  },
  loading: false,
});

export const useProfileContext = () => useContext(ProfileContext);
