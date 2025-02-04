import useTranslation from 'next-translate/useTranslation';
import { useCallback, useState } from 'react';
import useSnackbar from 'src/components/material/Snackbar/useSnackbar';
import { internalApiInstance } from 'src/providers/authProvider';
import endpoints from 'src/services/endpoints';

export type RequestCreateUser = {
  firstName: string;
  lastName: string;
  username: string;
  password: string;
  factNo: string;
  email: string;
  role: string;
  phoneNumber: string;
};

export type ResponseCreateUser = {
  data: {};
};

export function createUser(request: RequestCreateUser): Promise<ResponseCreateUser> {
  return internalApiInstance.post(endpoints.LOCAL_API_PREFIX_AUTH, {
    url: endpoints.SYSTEM_SETTINGS_CREATE_USER,
    ...request,
  });
}

const useCreateUser = () => {
  const [loading, setLoading] = useState<boolean>(false);
  const { t } = useTranslation();
  const { enqueueSnackbar } = useSnackbar();

  const mutation = useCallback(
    async (request: RequestCreateUser) => {
      setLoading(true);

      return createUser(request)
        .then((response) => {
          enqueueSnackbar(t('Create User success'), {
            variant: 'success',
          });
          return response;
        })
        .catch((error) => {
          enqueueSnackbar(error?.response?.data?.message || error?.message, {
            variant: 'error',
          });
          return error;
        })
        .finally(() => setLoading(false));
    },
    [enqueueSnackbar, t],
  );

  return {
    mutation,
    loading,
  };
};

export default useCreateUser;
