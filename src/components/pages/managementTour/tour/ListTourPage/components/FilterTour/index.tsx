import { Box, Grid, Paper, Typography } from '@mui/material';
import { endOfMonth, startOfMonth } from 'date-fns';
import useTranslation from 'next-translate/useTranslation';
import { FormProvider, useForm } from 'react-hook-form';
import DateField from 'src/components/material/form/DateInputField';
import DropdownField from 'src/components/material/form/DropdownField';
import FormTextField from 'src/components/material/form/FormTextField';
import { PADDING, SPACING } from 'src/constants/grid';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import { TourColorStatus } from 'src/types/managementTour/tour';

import { FilterFormRequest } from './types';
import { validation } from './validation';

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
          <Box display='flex' gap={2}>
            <Box flex={1}>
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
            </Box>
            <Box width={280} display='grid' alignItems='center'>
              <Box display='grid' gap={1}>
                <Box display='flex' gap={1}>
                  <Typography width={150}>Expiry Date Booking</Typography>
                  <Box
                    width={100}
                    height={20}
                    sx={{ backgroundColor: TourColorStatus.EXPIRY_DATE_BOOKING }}
                  ></Box>
                </Box>

                <Box display='flex' gap={1}>
                  <Typography width={150}>Over Booking</Typography>
                  <Box
                    width={100}
                    height={20}
                    sx={{ backgroundColor: TourColorStatus.OVER_BOOKING }}
                  ></Box>
                </Box>

                <Box display='flex' gap={1}>
                  <Typography width={150}>Remaining Amount</Typography>
                  <Box
                    width={100}
                    height={20}
                    sx={{ backgroundColor: TourColorStatus.REMAINING_AMOUNT }}
                  ></Box>
                </Box>
              </Box>
            </Box>
          </Box>
        </FormProvider>
      </Box>
    </Box>
  );
}
