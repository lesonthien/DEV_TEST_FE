import { Box } from '@mui/material';
import { isArray } from 'lodash';
import { useRouter } from 'next/router';
import { useCallback } from 'react';
import useSnackbar from 'src/components/material/Snackbar/useSnackbar';
import { Routes } from 'src/constants/route';
import useCreateCountry from 'src/services/basicData/country/createCountry';

import EditorCountryForm from '../components/EditorCountryForm';
import { EditorCountryFormRequest } from '../components/EditorCountryForm/types';

export default function CreateCountryPage() {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const { mutateAsync, status } = useCreateCountry();

  const handleSubmit = useCallback(
    (values: EditorCountryFormRequest) => {
      mutateAsync({
        id: values.id,
        vietNamName: values.vietNamName,
        englishName: values.englishName,
        chineseName: values.chineseName,
        userUpdate: values.userUpdate,
        timeUpdate: values.timeUpdate,
      })
        .then(() => {
          enqueueSnackbar('Create Country success!', { variant: 'success' });
          router.push(Routes.BASIC_DATA_COUNTRY);
        })
        .catch((error) => {
          const messages = error?.response?.data?.message;
          if (isArray(messages)) {
            messages.forEach((item: string) => {
              enqueueSnackbar(item, {
                variant: 'error',
              });
            });
            return;
          }
          enqueueSnackbar(messages || error?.message || 'Create Country failed!', {
            variant: 'error',
          });
        });
    },
    [enqueueSnackbar, mutateAsync, router],
  );

  return (
    <Box sx={{ position: 'relative' }}>
      <EditorCountryForm
        buttonLabel='Create'
        loading={status === 'pending'}
        onSubmit={handleSubmit}
      />
    </Box>
  );
}
