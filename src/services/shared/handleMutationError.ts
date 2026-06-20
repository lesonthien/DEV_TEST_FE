import { isArray } from 'lodash';

type SnackbarFn = (message: string, options?: { variant: string }) => void;

export function handleMutationError(error: unknown, enqueueSnackbar: SnackbarFn, fallbackMessage: string) {
  const err = error as { response?: { data?: { message?: string | string[] } } };
  if (isArray(err?.response?.data?.message)) {
    err.response!.data!.message.forEach((item: string) => {
      enqueueSnackbar(item, { variant: 'error' });
    });
    return;
  }
  enqueueSnackbar(fallbackMessage, { variant: 'error' });
}
