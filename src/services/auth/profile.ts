import { useCallback, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { internalApiInstance } from 'src/providers/authProvider';
import { RootState } from 'src/redux/types';
import { SET_USER_PROFILE } from 'src/redux/userProfile/userProfileType';
import { UserRole } from 'src/types/user';

import endpoints from '../endpoints';

export type ResponseUserProfile = {
  data: {
    id: number;
    fullname: string;
    email: string;
    phone: null;
    username: string;
    state: number;
    uid: number;
    note: string;
    role: UserRole;
  };
};

export function getProfile(): Promise<ResponseUserProfile> {
  return internalApiInstance.get(endpoints.LOCAL_API_PREFIX_AUTH, {
    params: {
      url: endpoints.PROFILE,
    },
  });
}

const useProfile = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const profile = useSelector((state: RootState) => state.userProfileReducer);
  const dispatch = useDispatch();

  const mutation = useCallback(async () => {
    setLoading(true);

    return getProfile()
      .then((response) => {
        dispatch({ type: SET_USER_PROFILE, payload: response.data });
        return response;
      })
      .catch((error) => {
        return error;
      })
      .finally(() => setLoading(false));
  }, [dispatch]);

  return {
    mutation,
    loading,
    profile,
  };
};

export default useProfile;
