import { Box, Grid } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { useFieldArray, useFormContext } from 'react-hook-form';
import Button from 'src/components/material/Button';
import { SPACING } from 'src/constants/grid';

import CustomerOrderItem from './CutomerOrderItem';

export default function ListCustomerOrder() {
  const { t } = useTranslation();

  const { control } = useFormContext();
  const { fields, append } = useFieldArray({
    control,
    name: 'customerList',
  });

  return (
    <Box width={1}>
      <Grid item container md={12} spacing={SPACING}>
        {fields.map((field, index) => (
          <Grid key={field.id} item lg={4} md={4}>
            <CustomerOrderItem index={index} />
          </Grid>
        ))}
      </Grid>
      <Box mt={2} display='flex' gap={2}>
        <Button
          label={t('Add Customer')}
          onClick={() =>
            append({
              id: '',
              name: '',
              use: false,
              dateStop: new Date(),
              country: {
                id: 'VN                  ',
                vietNamName: 'VIỆT NAM',
                englishName: 'VIET NAM',
                chineseName: null,
                userUpdate: 'system',
                timeUpdate: '06102009143025',
                factNo: 'VN                  ',
              },
            })
          }
        />
      </Box>
    </Box>
  );
}
