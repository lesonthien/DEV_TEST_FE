import { isArray } from 'lodash';
import { useRouter } from 'next/router';
import { useCallback, useEffect } from 'react';
import useSnackbar from 'src/components/material/Snackbar/useSnackbar';
import { Routes } from 'src/constants/route';
import { useLayoutAPI } from 'src/context/layoutContext/provider';
import useUpdateBank from 'src/services/basicData/bank/updateBank';
import { Bank } from 'src/types/basicData/bank';

import EditorBankForm from '../components/EditorBankForm';
import { EditorBankFormRequest } from '../components/EditorBankForm/types';

export default function UpdateBankPage({ data }: { data: Bank }) {
  const router = useRouter();
  const { mutateAsync, status } = useUpdateBank();
  const { enqueueSnackbar } = useSnackbar();
  const { onSetBreadcrum } = useLayoutAPI();

  useEffect(() => {
    onSetBreadcrum([
      { label: 'Basic Data - List Bank', link: Routes.BASIC_DATA_BANK },
      { label: data?.name },
    ]);
  }, [onSetBreadcrum, data?.name]);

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
          enqueueSnackbar('Update bank success!', { variant: 'success' });
        })
        .catch((error) => {
          const messages = error?.response?.data?.message;
          if (isArray(messages)) {
            messages.forEach((item: string) => {
              enqueueSnackbar(item, {
                variant: 'error',
              });
            });
            return;
          }
          enqueueSnackbar(messages || error?.message || 'Update bank failed!', {
            variant: 'error',
          });
        });
    },
    [enqueueSnackbar, mutateAsync, router],
  );

  return (
    <EditorBankForm
      buttonLalel='Update'
      loading={status === 'pending'}
      onSubmit={handleSubmit}
      title='Update Bank'
      defaultValues={{ ...data, use: data.use === '1' }}
    />
  );
}
