import { Box, Paper, Typography } from '@mui/material';
import { isArray } from 'lodash';
import useTranslation from 'next-translate/useTranslation';
import { useCallback, useEffect } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import CheckboxField from 'src/components/material/form/CheckboxField';
import FormTextField from 'src/components/material/form/FormTextField';
import useSnackbar from 'src/components/material/Snackbar/useSnackbar';
import { SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import useCreateDept from 'src/services/basicData/department/createDept';

import { CreateDeptFormRequest } from './types';
import { validation } from './validation';

export default function CreateDeptPage() {
  const { mutateAsync, status } = useCreateDept();
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslation();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<CreateDeptFormRequest>({
    resolver,
    defaultValues: {
      use: '0',
      timeUpdate: new Date().toISOString(),
      dateStop: '',
    },
  });

  const { watch, setValue, handleSubmit, control } = methods;

  useEffect(() => {
    const useValue = watch('use');
    if (useValue === '1') {
      setValue('dateStop', new Date().toISOString());
    } else {
      setValue('dateStop', '');
    }
  }, [setValue, watch]);

  const handleFormSubmit = useCallback(
    (values: CreateDeptFormRequest) => {
      mutateAsync(values)
        .then(() => {
          enqueueSnackbar('Create dept success!', { variant: 'success' });
        })
        .catch((error) => {
          const messages = error?.response?.data?.message;
          if (isArray(messages)) {
            messages.forEach((item: string) => {
              enqueueSnackbar(item, { variant: 'error' });
            });
            return;
          }
          enqueueSnackbar(messages || error?.message || 'Create dept failed!', {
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
          Create Dept
        </Typography>

        <Box mt={2} component='form'>
          <FormProvider {...methods}>
            <Box display='grid' gap={SPACING.md}>
              <FormTextField
                name='id'
                label={t('Code Dept')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
              <FormTextField
                name='deptName'
                label={t('Dept Name')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <CheckboxField name='use' label={t('Use')} />

              <FormTextField name='dateStop' label={t('Date Stop')} disabled />

              <FormTextField
                name='factNo'
                label={t('Fact No')}
                sx={{ display: 'none' }}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='userUpdate'
                label={t('User Update')}
                disabled
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField name='timeUpdate' label={t('Time Update')} disabled />

              <FormTextField
                name='branchNo'
                label={t('Branch Id')}
                sx={{ display: 'none' }}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='manager'
                label={t('Manager')}
                sx={{ display: 'none' }}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
            </Box>

            <Box mt={2}>
              <Button
                label={t('Create')}
                fullWidth
                type='submit'
                onClick={handleSubmit(handleFormSubmit)}
                loading={status === 'pending'}
              />
            </Box>
          </FormProvider>
        </Box>
      </Box>
    </Box>
  );
}
