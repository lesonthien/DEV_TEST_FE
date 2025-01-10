import { Box, Paper, Typography } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { useRouter } from 'next/router';
import { useCallback } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import CheckinPermission from 'src/components/CheckinPermission';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import FormTextField from 'src/components/material/form/FormTextField';
import PasswordField from 'src/components/material/form/PasswordField';
import PhoneNumberField from 'src/components/material/form/PhoneNumberField';
import { AutoCompleteCompanyField } from 'src/components/ui/AutoCompleteCompany';
import { AutoCompleteRoleField } from 'src/components/ui/AutoCompleteRole';
import { SPACING } from 'src/constants/grid';
import { Routes } from 'src/constants/route';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import useCreateUser from 'src/services/systemSettings/user/createUser';
import { ActionEnum } from 'src/types/user';
import { CreateUserFormRequest } from './types';
import { validation } from './validation';
import { phoneNumberToString } from 'src/libs/utils';

export default function CreateScreenPage() {
  const router = useRouter();
  const { mutation, loading } = useCreateUser();
  const { t } = useTranslation();

  const resolver = useYupValidationResolver(validation);
  const methods = useForm<CreateUserFormRequest>({
    resolver,
    defaultValues: {
      confirmPassword: '',
      firstName: '',
      lastName: '',
      username: '',
      password: '',
      fact: {
        factId: '',
        factName: '',
      },
      email: '',
      phoneNumber: '',
    },
  });

  const handleSubmit = useCallback(
    (values: CreateUserFormRequest) => {
      mutation({
        ...values,
        role: values.role.id,
        factNo: values.fact.factId,
        phoneNumber: phoneNumberToString(values.phoneNumber),
      }).then(() => {
        router.push(Routes.SYSTEM_SETTINGS_USERS);
      });
    },
    [mutation, router],
  );

  return (
    <Box sx={{ position: 'relative' }}>
      <Box component={Paper} py={5} px={10}>
        <Typography textAlign='center' variant='h2'>
          Create User
        </Typography>

        <Box mt={2} component='form'>
          <FormProvider {...methods}>
            <Box display='grid' gap={SPACING.md}>
              <FormTextField
                name='firstName'
                label={t('common:first_name')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <FormTextField
                name='lastName'
                label={t('common:last_name')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />
              <FormTextField
                name='username'
                label={t('common:username')}
                InputProps={{ startAdornment: <Icon name='user-interface' /> }}
              />

              <PasswordField
                name='password'
                label={t('common:password')}
                InputProps={{ startAdornment: <Icon name='password' /> }}
              />

              <PasswordField
                name='confirmPassword'
                label={t('common:confirm_password')}
                InputProps={{ startAdornment: <Icon name='password' /> }}
              />

              <FormTextField
                name='email'
                label={t('common:email')}
                InputProps={{ startAdornment: <Icon name='mail' /> }}
              />

              <AutoCompleteRoleField name='role' />

              <PhoneNumberField
                name='phoneNumber'
                label={t('common:phone_number')}
                InputProps={{ startAdornment: <Icon name='phone' /> }}
              />

              <CheckinPermission actions={[ActionEnum.CREATE, ActionEnum.UPDATE]}>
                <AutoCompleteCompanyField name='fact' />
              </CheckinPermission>
            </Box>

            <Box mt={2}>
              <Button
                label={t('Create')}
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
