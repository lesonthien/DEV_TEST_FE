import { Box, Button, Paper } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { FormProvider, useForm } from 'react-hook-form';
import { Icon } from 'src/components/icons';
import FormTextField from 'src/components/material/form/FormTextField';
import NumberField from 'src/components/material/form/NumberField';
import { PADDING, SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import { validation } from './validation';
import { useRefreshData } from 'src/context/dataContext/hooksContext';
import DateField from 'src/components/material/form/DateField';

export type FilterProductRequest = {
  name: string;
};

function FilterProduct() {
  const resolver = useYupValidationResolver(validation);
  const methods = useForm<FilterProductRequest>({
    resolver,
  });
  const { t } = useTranslation('sign-in');
  const refresh = useRefreshData();

  return (
    <Box component={Paper} p={PADDING.md}>
      <Button
        onClick={() => {
          refresh();
        }}
      >
        Refresh
      </Button>
      <Box component='form'>
        <FormProvider {...methods}>
          <Box display='flex' gap={SPACING.sm}>
            <FormTextField
              name='username'
              label={t('common:search')}
              placeholder={t('common:search')}
              InputProps={{ startAdornment: <Icon name='search' /> }}
            />

            <NumberField
              name='amount'
              label={t('common:amount')}
              placeholder={t('common:amount')}
            />

            <DateField name='date' />
          </Box>
        </FormProvider>
      </Box>
    </Box>
  );
}

export { FilterProduct };
