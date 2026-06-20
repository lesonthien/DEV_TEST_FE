import { useRouter } from 'next/router';
import { useCallback } from 'react';
import useSnackbar from 'src/components/material/Snackbar/useSnackbar';
import { Routes } from 'src/constants/route';
import useCreateBank from 'src/services//basicData/bank/createBank';
import { handleMutationError } from 'src/services/shared';

import EditorBankForm from '../components/EditorBankForm';
import { EditorBankFormRequest } from '../components/EditorBankForm/types';

export default function CreateBankPage() {
  const router = useRouter();
  const { mutateAsync, status } = useCreateBank();
  const { enqueueSnackbar } = useSnackbar();

  const handleSubmit = useCallback(
    (values: EditorBankFormRequest) => {
      mutateAsync({
        id: values.id,
        name: values.name,
        use: values.use ? '1' : '0',
        dateStop: new Date().toISOString(),
      })
        .then(() => {
          router.push(Routes.BASIC_DATA_BANK);
          enqueueSnackbar('Create bank success!', { variant: 'success' });
        })
        .catch((error) => {
          handleMutationError(error, enqueueSnackbar, 'Create bank failed!');
        });
    },
    [enqueueSnackbar, mutateAsync, router],
  );

  return (
    <EditorBankForm
      buttonLalel='Create'
      loading={status === 'pending'}
      onSubmit={handleSubmit}
      title='Create Bank'
    />
  );
}
