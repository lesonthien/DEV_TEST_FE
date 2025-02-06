import { Box, Paper, Typography } from '@mui/material';
import { isArray } from 'lodash';
import useTranslation from 'next-translate/useTranslation';
import { useRouter } from 'next/router';
import { useCallback } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import FormTextField from 'src/components/material/form/FormTextField';
import useSnackbar from 'src/components/material/Snackbar/useSnackbar';
import { SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import useCreateCountry from 'src/services/basicData/country/createCountry';

import { CreateCountryFormRequest } from './types';
import { validation } from './validation';

export default function CreateCountryPage() {
  const router = useRouter();
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslation();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<CreateCountryFormRequest>({
    resolver,
    defaultValues: {
      id: '',
      vietNamName: '',
      englishName: '',
      chineseName: '',
      userUpdate: '',
      timeUpdate: '',
    },
  });

  const { mutateAsync, status } = useCreateCountry();

  const handleSubmit = useCallback(
    (values: CreateCountryFormRequest) => {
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
        })
        .catch((error) => {
          if (isArray(error.response.data.message)) {
            error.response.data.message.forEach((item: string) => {
              enqueueSnackbar(item, {
                variant: 'error',
              });
            });
            return;
          }
          enqueueSnackbar('Create Country failed!', {
            variant: 'error',
          });
        });
    },
    [enqueueSnackbar, mutateAsync],
  );

  return (
    <Box sx={{ position: 'relative' }}>
      <Box component={Paper} py={5} px={10}>
        <Typography textAlign='center' variant='h2'>
          Create Country
        </Typography>

        <Box mt={2} component='form'>
          <FormProvider {...methods}>
            <Box display='grid' gap={SPACING.md}>
              <FormTextField
                name='id'
                label={t('Code Country')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='vietNamName'
                label={t('VietNamese Name')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='englishName'
                label={t('English Name')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
              <FormTextField
                name='chineseName'
                label={t('Chinese Name')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='userUpdate'
                label={t('User Update')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='timeUpdate'
                label={t('Time Update ')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
            </Box>

            <Box mt={2}>
              <Button
                label={t('Create')}
                fullWidth
                type='submit'
                onClick={methods.handleSubmit(handleSubmit)}
                loading={status === 'pending'}
              />
            </Box>
          </FormProvider>
        </Box>
      </Box>
    </Box>
  );
}
