import { Box, Grid } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { useCallback } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import Button from 'src/components/material/Button';
import AutoCompleteField from 'src/components/material/form/AutoCompleteField';
import CheckboxField from 'src/components/material/form/CheckboxField';
import DateField from 'src/components/material/form/DateInputField';
import FormTextField from 'src/components/material/form/FormTextField';
import NumberField from 'src/components/material/form/NumberField';
import RadioGroupField from 'src/components/material/form/RadioGroupField';
import ContentTabView from 'src/components/ui/ContentTabView';
import { SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import { formatMoney } from 'src/libs/utils';
import { tourStatusOptions, tourTransportOptions } from 'src/types/managementTour/tour';

import { useTourDetailContext } from '../../../../context/hooksContext';
import { TourSettingsFormType } from './types';
import { validation } from './validation';

export default function TourSettingsForm() {
  const { t } = useTranslation();
  const data = useTourDetailContext();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<TourSettingsFormType>({
    resolver,
    defaultValues: {
      returnDate: new Date(data.returnDate),
      startDate: new Date(data.departureDate),
      tripCode: data.departureCode,
      returnTripCode: data.returnCode,

      tourPrice: formatMoney(data.adultPrice),
      childrenPrice: formatMoney(data.childPrice),
      infantPrice: formatMoney(data.infantPrice),
      babyPrice: formatMoney(data.toddlerPrice),

      visaPrice: formatMoney(data.visaFee),
      tipPrice: formatMoney(data.tipFee),
      foreignSurcharge: formatMoney(data.foreignFee),
      singleRoomSurcharge: formatMoney(data.singleRoomFee),
    },
  });

  const handleSubmit = useCallback((_values: TourSettingsFormType) => {
    // TODO: implement tour settings submission
  }, []);

  return (
    <Box>
      <Box component='form'>
        <FormProvider {...methods}>
          <Grid container spacing={SPACING}>
            <Grid item md={6}>
              <ContentTabView headertext='Tour information'>
                <Grid container spacing={SPACING.xs}>
                  <Grid item md={12}>
                    <RadioGroupField
                      label='Trạng thái'
                      radioControlProps={{
                        sx: {
                          flexWrap: 'wrap',
                          flexDirection: 'row',
                        },
                      }}
                      options={tourStatusOptions}
                      name='tourStatus'
                      getItemLabel={(item) => item.label}
                      getItemValue={(item) => item.value}
                    />
                  </Grid>
                  <Grid item md={12}>
                    <RadioGroupField
                      label='Vận chuyển'
                      radioControlProps={{
                        sx: {
                          flexWrap: 'wrap',
                          flexDirection: 'row',
                        },
                      }}
                      options={tourTransportOptions}
                      name='transportType'
                      getItemLabel={(item) => item.label}
                      getItemValue={(item) => item.value}
                    />
                  </Grid>
                  <Grid item md={6}>
                    <FormTextField label='Tour code' name='tourCode' />
                  </Grid>
                  <Grid item md={6}>
                    <FormTextField label='Tuyến' name='route' />
                  </Grid>
                  <Grid item md={12}>
                    <FormTextField rows={3} multiline label='Ghi chú' name='noted' />
                  </Grid>
                  <Grid item md={6}>
                    <DateField label='Ngày đi' name='startDate' />
                  </Grid>
                  <Grid item md={6}>
                    <FormTextField label='Code đi' name='tripCode' />
                  </Grid>

                  <Grid item md={6}>
                    <DateField label='Ngày về' name='returnDate' />
                  </Grid>
                  <Grid item md={6}>
                    <FormTextField label='Code về' name='returnTripCode' />
                  </Grid>

                  <Grid item md={6}>
                    <DateField label='Hạn bán tour' name='expiryDateSellTour' />
                  </Grid>

                  <Grid item md={6}>
                    <FormTextField type='number' label='Số ngày' name='numberDate' />
                  </Grid>
                  <Grid item md={6}>
                    <CheckboxField label='Cho phép đại lý bán vé' name='isAgentAllowedToSell' />
                  </Grid>
                  <Grid item md={6}>
                    <CheckboxField label='Cho phép chọn ghế' name='isSeatSelectionEnabled' />
                  </Grid>
                  <Grid item md={6}>
                    <FormTextField
                      type='number'
                      label='Tổng vé đại lý được bán'
                      name='totalAgentTicketsAvailable'
                    />
                  </Grid>

                  <Grid item md={6}>
                    <FormTextField type='number' label='Tổng vé' name='totalTicket' />
                  </Grid>
                  <Grid item md={6}>
                    <AutoCompleteField
                      name='primaryGuide'
                      options={[]}
                      getItemLabel={(item) => item}
                      label='Hướng dẫn viên 1'
                    />
                  </Grid>
                  <Grid item md={6}>
                    <AutoCompleteField
                      name='secondaryGuide'
                      options={[]}
                      getItemLabel={(item) => item}
                      label='Hướng dẫn viên 2'
                    />
                  </Grid>
                </Grid>
              </ContentTabView>
            </Grid>
            <Grid item md={6}>
              <ContentTabView headertext='Tour price'>
                <Box display='grid' gap={SPACING.xs}>
                  <NumberField name='tourPrice' label='Giá bán' />
                  <NumberField name='childrenPrice' label='Giá trẻ em (7-14 tuổi)' />
                  <NumberField name='babyPrice' label='Giá trẻ nhỏ (2-7 tuổi)' />
                  <NumberField name='infantPrice' label='Giá trẻ sơ sinh (0-1 tuổi)' />
                  <NumberField name='foreignSurcharge' label='Giá phụ thu ngoại quốc' />
                  <NumberField name='singleRoomSurcharge' label='Giá phụ thu phòng đơn' />
                  <NumberField name='tipPrice' label='Tip' />
                  <NumberField name='visaPrice' label='Phí Visa (nếu có)' />
                </Box>
              </ContentTabView>
            </Grid>
          </Grid>

          <Box mt={2}>
            <Button
              label={t('common:save')}
              fullWidth
              type='submit'
              onClick={methods.handleSubmit(handleSubmit)}
            />
          </Box>
        </FormProvider>
      </Box>
    </Box>
  );
}
