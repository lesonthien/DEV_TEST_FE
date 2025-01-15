import { Box, Paper, Typography } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { useRouter } from 'next/router';
import { useCallback } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import FormTextField from 'src/components/material/form/FormTextField';
import { SPACING } from 'src/constants/grid';
import { Routes } from 'src/constants/route';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import { CreateDeptFormRequest } from './types';
import { validation } from './validation';
import useCreateDept from 'src/services/basicData/department/createDept';
import useSnackbar from 'src/components/material/Snackbar/useSnackbar';
import { isArray } from 'lodash';

export default function CreateDeptPage() {
  const router = useRouter();
  const { mutateAsync, status } = useCreateDept();
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslation();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<CreateDeptFormRequest>({
    resolver,
  });

  const handleSubmit = useCallback(
    (values: CreateDeptFormRequest) => {
      console.log(values);
      mutateAsync({
        id: values.id,
        deptName: values.deptName,
        factId: values.factId,
        branchId: values.branchId,
        use: values.use,
        dateStop: new Date().toISOString(),
        userUpdate: values.userUpdate,
        timeUpdate: values.timeUpdate,
        manager: values.manager,
      })
        .then((res) => {
          enqueueSnackbar('Create dept success!', { variant: 'success' });
        })
        .catch((error) => {
          console.log('Error response:', error.response);
          if (isArray(error.response.data.message)) {
            error.response.data.message.forEach((item: string) => {
              enqueueSnackbar(item, {
                variant: 'error',
              });
            });
            return;
          }
          enqueueSnackbar('Create dept failed!', {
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

              <FormTextField
                name='use'
                label={t('Use')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
              <FormTextField
                name='dateStop'
                label={t('Date Stop')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
              <FormTextField
                name='factId'
                label={t('Fact Id')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
              <FormTextField
                name='userUpdate'
                label={t('User Update')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
              <FormTextField
                name='timeUpdate'
                label={t('Time Update')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='branchId'
                label={t('Branch Id')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              {/* <AutoCompleteRoleField name='role' /> */}

              <FormTextField
                name='manager'
                label={t('Manager')}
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
