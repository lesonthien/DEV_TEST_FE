import { Box, Paper, Typography, Checkbox, FormControlLabel } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { useRouter } from 'next/router';
import { useCallback, useEffect } from 'react';
import { FormProvider, useForm, Controller } from 'react-hook-form';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import FormTextField from 'src/components/material/form/FormTextField';
import { SPACING } from 'src/constants/grid';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import { CreateDeptFormRequest } from './types';
import { validation } from './validation';
import useCreateDept from 'src/services/basicData/department/createDept';
import useSnackbar from 'src/components/material/Snackbar/useSnackbar';
import { isArray } from 'lodash';

export default function CreateDeptPage() {
  const router = useRouter();
  const { mutateAsync, status } = useCreateDept();
  const { enqueueSnackbar } = useSnackbar();
  const { t } = useTranslation();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<CreateDeptFormRequest>({
    resolver,
    defaultValues: {
      use: '0', // Mặc định là không chọn
      timeUpdate: new Date().toISOString(), // Cập nhật thời gian khi mở form
      dateStop: '', // Mặc định là null
    },
  });

  // Lấy giá trị form
  const { watch, setValue, handleSubmit, control } = methods;

  // Khi người dùng chọn Use, cập nhật hoặc xóa dateStop
  useEffect(() => {
    const useValue = watch('use');
    if (useValue === '1') {
      setValue('dateStop', new Date().toISOString());
    } else {
      setValue('dateStop', '');
    }
  }, [watch('use'), setValue]);

  const handleFormSubmit = useCallback(
    (values: CreateDeptFormRequest) => {
      mutateAsync(values)
        .then(() => {
          enqueueSnackbar('Create dept success!', { variant: 'success' });
        })
        .catch((error) => {
          console.log('Error response:', error.response);
          if (isArray(error.response.data.message)) {
            error.response.data.message.forEach((item: string) => {
              enqueueSnackbar(item, { variant: 'error' });
            });
            return;
          }
          enqueueSnackbar('Create dept failed!', { variant: 'error' });
        });
    },
    [enqueueSnackbar, mutateAsync],
  );

  return (
    <Box sx={{ position: 'relative' }}>
      <Box component={Paper} py={5} px={10}>
        <Typography textAlign='center' variant='h2'>
          Create Dept
        </Typography>

        <Box mt={2} component='form'>
          <FormProvider {...methods}>
            <Box display='grid' gap={SPACING.md}>
              <FormTextField
                name='id'
                label={t('Code Dept')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
              <FormTextField
                name='deptName'
                label={t('Dept Name')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              {/* Checkbox Use */}
              <Controller
                name='use'
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={field.value === '1'}
                        onChange={(e) => field.onChange(e.target.checked ? '1' : '0')}
                      />
                    }
                    label={t('Use')}
                  />
                )}
              />

              {/* Ngày dừng - sẽ được cập nhật khi chọn Use */}
              <FormTextField
                name='dateStop'
                label={t('Date Stop')}
                disabled
              />

              <FormTextField
                name='factNo'
                label={t('Fact No')}
                sx={{ display: 'none' }} // Ẩn khỏi giao diện
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
              <FormTextField
                name='userUpdate'
                label={t('User Update')}
                disabled
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              {/* Thời gian cập nhật */}
              <FormTextField
                name='timeUpdate'
                label={t('Time Update')}
                disabled // Không cho chỉnh sửa, mặc định lấy thời gian hiện tại
              />

              <FormTextField
                name='branchNo'
                label={t('Branch Id')}
                sx={{ display: 'none' }} // Ẩn khỏi giao diện
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='manager'
                label={t('Manager')}
                sx={{ display: 'none' }} 
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
            </Box>

            <Box mt={2}>
              <Button
                label={t('Create')}
                fullWidth
                type='submit'
                onClick={handleSubmit(handleFormSubmit)}
                loading={status === 'pending'}
              />
            </Box>
          </FormProvider>
        </Box>
      </Box>
    </Box>
  );
}
