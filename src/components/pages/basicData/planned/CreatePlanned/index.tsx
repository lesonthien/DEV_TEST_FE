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
import { CreatePlannedSalesFormRequest } from './types';
import { validation } from './validation';
import useCreatePlannedSales from 'src/services/basicData/plannedsales/createPlannedSalest';
import useSnackbar from 'src/components/material/Snackbar/useSnackbar';
import { isArray } from 'lodash';

export default function CreatePlannedPage() {
  const router = useRouter();
  const { mutateAsync, status } = useCreatePlannedSales();
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslation();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<CreatePlannedSalesFormRequest>({
    resolver,
  });

  const handleSubmit = useCallback(
    (values: CreatePlannedSalesFormRequest) => {
      mutateAsync({
        factNo: values.factNo,
        deptNo: values.deptNo,        
        month: values.month,
        planSale: values.planSale,
        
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
          Create Planned Sales
        </Typography>

        <Box mt={2} component='form'>
          <FormProvider {...methods}>
            <Box display='grid' gap={SPACING.md}>
              <FormTextField
                name='deptNo'
                label={t('Code Dept')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
              <FormTextField
                name='month'
                label={t('Month')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='planSale'
                label={t('Plan Sale')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
            
              <FormTextField
                name='factNo'
                label={t('Fact No')}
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
