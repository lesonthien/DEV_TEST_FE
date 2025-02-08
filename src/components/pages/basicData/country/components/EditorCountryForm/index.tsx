import { Box, Paper, Typography } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { useCallback } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import FormTextField from 'src/components/material/form/FormTextField';
import { SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';

import { EditorCountryFormRequest } from './types';
import { validation } from './validation';

export default function EditorCountryForm({
  onSubmit,
  loading,
  buttonLabel,
}: {
  onSubmit(values: EditorCountryFormRequest): void;
  loading: boolean;
  buttonLabel: string;
}) {
  const { t } = useTranslation();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<EditorCountryFormRequest>({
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

  const handleSubmit = useCallback(
    (values: EditorCountryFormRequest) => {
      onSubmit(values);
    },
    [onSubmit],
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
                label={buttonLabel}
                fullWidth
                type='submit'
                onClick={methods.handleSubmit(handleSubmit)}
                loading={loading}
              />
            </Box>
          </FormProvider>
        </Box>
      </Box>
    </Box>
  );
}
