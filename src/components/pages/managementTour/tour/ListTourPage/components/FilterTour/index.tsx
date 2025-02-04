import { Box, Grid, Paper } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { FormProvider, useForm } from 'react-hook-form';
import { Icon } from 'src/components/icons';
import FormTextField from 'src/components/material/form/FormTextField';
import { PADDING, SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import DateField from 'src/components/material/form/DateField';
import { endOfMonth, startOfMonth } from 'date-fns';
import DropdownField from 'src/components/material/form/DropdownField';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import { formatDate } from 'src/libs/date';
import { DATE_FORMAT_API } from 'src/constants/constants';
import { useFilterObjectContext } from 'src/context/filterContext/hooksContext';

import { validation } from './validation';
import { FilterFormRequest } from './types';

export default function FilterTour() {
  const { t } = useTranslation();

  const today = new Date();
  const startOfCurrentMonth = startOfMonth(today);
  const endOfCurrentMonth = endOfMonth(today);
  const { onUpdateFilterObject } = useAPIFilterContext();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<FilterFormRequest>({
    resolver,
    defaultValues: {
      startDate: startOfCurrentMonth,
      endDate: endOfCurrentMonth,
    },
  });

  const handleChangeFilter = (name: string, value: any) => {
    onUpdateFilterObject({ [name]: value });
  };

  return (
    <Box component={Paper} p={PADDING}>
      <Box component='form'>
        <FormProvider {...methods}>
          <Grid container spacing={SPACING}>
            <Grid item sm={3}>
              <DateField
                name='startDate'
                label={t('Từ ngày')}
                onChange={(value) => handleChangeFilter('startDate', value)}
              />
              <FormTextField name='username' label={t('Tour Code')} />
            </Grid>

            <Grid item sm={3}>
              <DateField
                name='endDate'
                label={t('Đến ngày')}
                onChange={(value) => handleChangeFilter('endDate', value)}
              />
              <FormTextField name='name' label={t('Tour Name')} />
            </Grid>

            <Grid item sm={3}>
              <DropdownField
                name='typeTour'
                label={t('Tour Type')}
                options={[
                  { label: 'Group Tour', value: 1 },
                  { label: 'Single Tour', value: 2 },
                ]}
                getItemLabel={(item) => item.label}
                getItemValue={(item) => item}
              />
              <FormTextField name='name' label={t('Tour ')} />
            </Grid>

            <Grid item sm={3}>
              <DropdownField
                name='status'
                label={t('Trạng thái')}
                options={[
                  { label: 'status 1', value: 1 },
                  { label: 'status 2', value: 2 },
                  { label: 'status 3', value: 3 },
                ]}
                getItemLabel={(item) => item.label}
                getItemValue={(item) => item}
              />
              <FormTextField name='priceprice' label={t('Giá')} />
            </Grid>
          </Grid>
        </FormProvider>
      </Box>
    </Box>
  );
}
