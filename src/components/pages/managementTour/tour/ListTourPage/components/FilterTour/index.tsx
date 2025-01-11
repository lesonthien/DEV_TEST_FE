import { Box, Grid, Paper } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { FormProvider, useForm } from 'react-hook-form';
import { Icon } from 'src/components/icons';
import FormTextField from 'src/components/material/form/FormTextField';
import { PADDING, SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import { FilterFormRequest } from './types';
import { validation } from './validation';

export default function FilterTour() {
  const { t } = useTranslation();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<FilterFormRequest>({
    resolver,
  });

  return (
    <Box component={Paper} p={PADDING}>
      <Box component='form'>
        <FormProvider {...methods}>
          <Grid container spacing={SPACING}>
            <Grid item sm={3}>
              <FormTextField name='username' label={t('Tour Code')} />

              <FormTextField name='name' label={t('Tour Name')} />
            </Grid>

            <Grid item sm={3}>
              <FormTextField name='date1' label={t('Từ ngày')} />

              <FormTextField name='date2' label={t('Đến ngày')} />
            </Grid>

            <Grid item sm={3}>
              <FormTextField name='status' label={t('Trạng thái')} />

              <FormTextField name='priceprice' label={t('Giá')} />
            </Grid>
          </Grid>
        </FormProvider>
      </Box>
    </Box>
  );
}
