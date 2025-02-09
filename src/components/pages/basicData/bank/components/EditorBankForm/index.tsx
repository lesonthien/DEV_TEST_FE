import { Box, Paper, Typography } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { useCallback } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import Button from 'src/components/material/Button';
import CheckboxField from 'src/components/material/form/CheckboxField';
import DateField from 'src/components/material/form/DateInputField';
import FormTextField from 'src/components/material/form/FormTextField';
import { SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';

import { EditorBankFormRequest } from './types';
import { validation } from './validation';

export default function EditorBankForm({
  loading,
  onSubmit,
  buttonLalel,
  title,
  defaultValues,
}: {
  onSubmit(values: EditorBankFormRequest): void;
  loading: boolean;
  title: string;
  buttonLalel: string;
  defaultValues?: EditorBankFormRequest;
}) {
  const { t } = useTranslation();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<EditorBankFormRequest>({
    resolver,
    defaultValues,
  });

  const handleSubmit = useCallback(
    (values: EditorBankFormRequest) => {
      onSubmit(values);
    },
    [onSubmit],
  );

  return (
    <Box sx={{ position: 'relative' }}>
      <Box component={Paper} py={5} px={10}>
        <Typography textAlign='center' variant='h2'>
          {title}
        </Typography>

        <Box mt={2} component='form'>
          <FormProvider {...methods}>
            <Box display='grid' gap={SPACING.md}>
              <FormTextField name='id' label={t('Account Number')} />
              <FormTextField name='name' label={t('Bank Name')} />

              <DateField name='dateStop' label={t('Date Stop')} />

              <CheckboxField name='use' label={t('Use')} />
            </Box>

            <Box mt={2}>
              <Button
                label={buttonLalel}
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
