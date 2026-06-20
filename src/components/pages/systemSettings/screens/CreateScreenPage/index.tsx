import { Box, Paper, Typography } from '@mui/material';
import { isArray } from 'lodash';
import useTranslation from 'next-translate/useTranslation';
import { useCallback } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import AutoCompleteField from 'src/components/material/form/AutoCompleteField';
import FormTextField from 'src/components/material/form/FormTextField';
import useSnackbar from 'src/components/material/Snackbar/useSnackbar';
import { AutoCompleteScreenField } from 'src/components/ui/AutoCompleteScreen';
import { SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import useCreateScreen from 'src/services/systemSettings/screen/createScreen';
import { ScreenOptions } from 'src/types/user';

import { CreateScreenFormRequest } from './types';
import { validation } from './validation';

export default function CreateScreenPage() {
  const { t } = useTranslation();
  const resolver = useYupValidationResolver(validation);
  const methods = useForm<CreateScreenFormRequest>({
    resolver,
  });
  const { mutateAsync, status } = useCreateScreen();
  const { enqueueSnackbar } = useSnackbar();

  const handleSubmit = useCallback(
    (values: CreateScreenFormRequest) => {
      mutateAsync({
        anceObj: values.anceObj?.id,
        id: values.id,
        objLevel: Number(values.objLevel),
        objName: values.obj.label,
      })
        .then(() => {
          enqueueSnackbar('Create screen success!', { variant: 'success' });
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
          enqueueSnackbar(messages || error?.message || 'Create screen failed!', {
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
          Create Screen
        </Typography>

        <Box mt={2} component='form'>
          <FormProvider {...methods}>
            <Box display='grid' gap={SPACING.md}>
              <FormTextField
                name='id'
                label={t('Screen No')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
                disabled
              />

              <AutoCompleteField
                name='obj'
                options={ScreenOptions}
                label={t('Screen Name')}
                getItemLabel={(item) => item.label}
                getItemValue={(item) => item}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
                onChange={(_e, value: any) => {
                  if (value) {
                    methods.setValue('id', value?.value);
                  }
                }}
              />

              <FormTextField
                name='winNo'
                label={t('Win No')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='objLevel'
                label={t('Level Screen')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <AutoCompleteScreenField name='anceObj' label={t('Parent Screen')} />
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
