import { Box, Button, Grid, Paper } from '@mui/material';
import React from 'react';
import AutoCompleteField from 'src/components/material/form/AutoCompleteField';
import DateField from 'src/components/material/form/DateInputField';
import FormTextField from 'src/components/material/form/FormTextField';
import RadioGroupField from 'src/components/material/form/RadioGroupField';
import { PADDING, SPACING } from 'src/constants/grid';

const CustomerOrderItem = React.memo(({ index }: { index: number }) => {
  return (
    <Box component={Paper} p={PADDING} display='flex' gap={2}>
      <Grid container spacing={SPACING}>
        <Grid item md={7}>
          <Box display='grid' gap={1}>
            <FormTextField name={`customerList.${index}.name`} label={'Full name'} />

            <DateField name={`customerList.${index}.dateStop`} label={'Birth date'} />

            <FormTextField name={`customerList.${index}.phoneNumber`} label={'Phone number'} />

            <AutoCompleteField
              name={`customerList.${index}.roomType`}
              options={[
                { label: 'Người lớn' },
                { label: 'Trẻ em' },
                { label: 'Trẻ nhỏ' },
                { label: 'Trẻ sơ sinh' },
              ]}
              getItemLabel={(item) => item.label}
              getItemValue={(item) => item}
              label='Loại phòng'
            />

            <RadioGroupField
              radioControlProps={{
                sx: {
                  flexWrap: 'wrap',
                  flexDirection: 'row',
                },
              }}
              options={[
                { label: 'Người lớn' },
                { label: 'Trẻ em' },
                { label: 'Trẻ nhỏ' },
                { label: 'Trẻ sơ sinh' },
              ]}
              getItemLabel={(item) => item.label}
              getItemValue={(item) => item.label}
              name='use'
              label='Loại khách'
            />
          </Box>
        </Grid>

        <Grid item md={5}>
          <Box component={Paper} gap={2} p={1} display='flex' justifyContent='center'>
            <Box display='grid' gap={2}>
              <Box>
                <Box mb={1} display='flex' justifyContent='center'>
                  <Button
                    variant='outlined'
                    size='small'
                    sx={{ p: 1, width: 68, textAlign: 'center', maxHeight: 30 }}
                  >
                    Tài xế
                  </Button>
                </Box>

                <Box display='grid' gap={1}>
                  {[...Array(8)].map((_, rowIndex) => (
                    <Box key={rowIndex} display='flex' gap={0.5}>
                      {[...Array(2)].map((_, colIndex) => {
                        const seatNumber = rowIndex * 2 + colIndex + 1;
                        return (
                          <Button
                            key={seatNumber}
                            variant='outlined'
                            size='small'
                            sx={{
                              p: 1,
                              minWidth: 30,
                              width: 30,
                              textAlign: 'center',
                              maxHeight: 30,
                            }}
                          >
                            {seatNumber}
                          </Button>
                        );
                      })}
                    </Box>
                  ))}
                </Box>
              </Box>
            </Box>

            <Box>
              <Box mb={1} display='flex' justifyContent='center'>
                <Button
                  variant='outlined'
                  size='small'
                  sx={{ p: 1, width: 68, textAlign: 'center', maxHeight: 30 }}
                >
                  Cửa xe
                </Button>
              </Box>

              <Box display='grid' gap={1}>
                {[...Array(8)].map((_, rowIndex) => (
                  <Box key={rowIndex} display='flex' gap={0.5}>
                    {[...Array(2)].map((_, colIndex) => {
                      const seatNumber = rowIndex * 2 + colIndex + 1;
                      return (
                        <Button
                          key={seatNumber}
                          variant='outlined'
                          size='small'
                          sx={{ p: 1, minWidth: 30, width: 30, textAlign: 'center', maxHeight: 30 }}
                        >
                          {seatNumber + 16}
                        </Button>
                      );
                    })}
                  </Box>
                ))}
              </Box>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
});

export default CustomerOrderItem;
