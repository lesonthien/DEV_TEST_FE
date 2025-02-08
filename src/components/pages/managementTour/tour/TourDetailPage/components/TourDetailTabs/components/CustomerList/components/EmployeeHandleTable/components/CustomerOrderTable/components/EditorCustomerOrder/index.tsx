import { Box, Grid } from '@mui/material';
import { useCallback } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import Button from 'src/components/material/Button';
import AutoCompleteField from 'src/components/material/form/AutoCompleteField';
import DateField from 'src/components/material/form/DateInputField';
import { TourDetailInfor } from 'src/components/pages/managementTour/tour/TourDetailPage/components/TourDetailInfo';
import ContentTabView from 'src/components/ui/ContentTabView';
import { SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';

import ListCustomerOrder from './components/ListCustomerOrder';
import { EditorCustomerOrderFormRequest } from './types';
import { validation } from './validation';

export default function EditorCustomerOrder({
  loading,
  buttonLabel,
}: {
  onSubmit(values: EditorCustomerOrderFormRequest): void;
  loading: boolean;
  buttonLabel: string;
  defaultValues?: EditorCustomerOrderFormRequest[];
}) {
  const resolver = useYupValidationResolver(validation);
  const methods = useForm<{
    customerList: EditorCustomerOrderFormRequest[];
  }>({
    resolver,
    defaultValues: { customerList: [] },
  });

  const handleSubmit = useCallback((values: { customerList: EditorCustomerOrderFormRequest[] }) => {
    console.log(values);
  }, []);

  return (
    <Box>
      <Box mt={2} component='form'>
        <FormProvider {...methods}>
          <Grid container spacing={SPACING}>
            <Grid item md={2}>
              <Box display='grid' gap={SPACING}>
                <TourDetailInfor />

                <ContentTabView headertext='Thông tin đặt chỗ'>
                  <Box>
                    <AutoCompleteField
                      label='Nhân viên xử lí'
                      options={[]}
                      getItemLabel={(item) => item}
                      getItemValue={(item) => item}
                      name='employeeHandler'
                    />
                    <DateField name='orderDate' label='Ngày đặt chỗ' />
                    <DateField name='orderDate' label='Ngày hết hạn đặt chỗ' />

                    <AutoCompleteField
                      label='Nguồn khách'
                      options={[]}
                      getItemLabel={(item) => item}
                      getItemValue={(item) => item}
                      name='sourceCustomer'
                    />
                  </Box>
                </ContentTabView>
              </Box>
            </Grid>

            <Grid item md={10}>
              <ListCustomerOrder />
              <Box mt={2} display='flex' gap={2}>
                <Button
                  label={buttonLabel}
                  type='submit'
                  onClick={methods.handleSubmit(handleSubmit)}
                  loading={loading}
                />
              </Box>
            </Grid>
          </Grid>
        </FormProvider>
      </Box>
    </Box>
  );
}
