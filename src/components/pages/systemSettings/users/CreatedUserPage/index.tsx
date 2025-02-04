import { Box, Paper, Typography } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { useRouter } from 'next/router';
import { useCallback } from 'react';
import { FormProvider, useForm } from 'react-hook-form';
import { Icon } from 'src/components/icons';
import Button from 'src/components/material/Button';
import FormTextField from 'src/components/material/form/FormTextField';
import PasswordField from 'src/components/material/form/PasswordField';
import PhoneNumberField from 'src/components/material/form/PhoneNumberField';
import { AutoCompleteRoleField } from 'src/components/ui/AutoCompleteRole';
import { SPACING } from 'src/constants/grid';
import { Routes } from 'src/constants/route';
import useYupValidationResolver from 'src/helpers/useYupValidationResolver';
import { phoneNumberToString } from 'src/libs/utils';
import useCreateUser from 'src/services/systemSettings/user/createUser';
import { useProfileContext } from 'src/context/profileContext/hooksContext';

import SelectCompany from './components/SelectCompany';
import { CreateUserFormRequest } from './types';
import { validation } from './validation';

export default function CreateUserPage() {
  const router = useRouter();
  const { mutation, loading } = useCreateUser();
  const { t } = useTranslation();
  const { profile } = useProfileContext();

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
        factNo: profile?.profile.factNo,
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
        factNo: values.fact.factNo,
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

              <SelectCompany />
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
