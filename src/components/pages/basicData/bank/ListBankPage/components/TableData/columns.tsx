import { Box, Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { useRouter } from 'next/router';
import { useSnackbar } from 'notistack';
import { useCallback } from 'react';
import CheckinPermission from 'src/components/CheckinPermission';
import Button from 'src/components/material/Button';
import { Routes } from 'src/constants/route';
import { formatDate } from 'src/libs/date';
import { formatString } from 'src/libs/utils';
import useDeleteBank from 'src/services/basicData/bank/deleteBank';
import { Bank } from 'src/types/basicData/bank';
import { ActionEnum } from 'src/types/user';

const useColumns = () => {
  const { t } = useTranslation();
  const router = useRouter();

  const columns: MRT_ColumnDef<Bank>[] = [
    {
      accessorKey: 'factNo',
      header: t('factNo'),
    },
    {
      accessorKey: 'id',
      header: t('Account number'),
    },
    {
      accessorKey: 'name',
      header: t('Bank Name'),
    },
    {
      accessorKey: 'use',
      header: t('Use'),
    },
    {
      accessorKey: 'dateStop',
      header: t('Date Stop'),
      Cell: ({ renderedCellValue }) => {
        if (!renderedCellValue) return '';
        if (!renderedCellValue || isNaN(Number(renderedCellValue))) return 'N/A';
        return (
          <Typography>{formatDate(new Date(Number(renderedCellValue)).toString())}</Typography>
        );
      },
    },
    {
      header: t('Actions'),
      Cell: ({ row }) => {
        const { mutateAsync } = useDeleteBank();
        const { enqueueSnackbar } = useSnackbar();

        const handleDelete = useCallback(() => {
          mutateAsync({ factNo: '', id: row.original.id })
            .then((res) => {
              enqueueSnackbar('Delete success!', { variant: 'success' });
            })
            .catch((error) => {
              enqueueSnackbar('Delete failed!', {
                variant: 'error',
              });
            });
        }, [enqueueSnackbar, mutateAsync, row.original.id]);

        return (
          <Box display='flex' gap={1}>
            <CheckinPermission actions={[ActionEnum.DELETE]}>
              <Button color='error' size='small'>
                Delete
              </Button>
            </CheckinPermission>

            <CheckinPermission actions={[ActionEnum.DELETE]}>
              <Button
                color='primary'
                size='small'
                onClick={() =>
                  router.push(formatString(Routes.BASIC_DATA_BANK_UPDATE, { id: row.original.id }))
                }
              >
                Edit
              </Button>
            </CheckinPermission>
          </Box>
        );
      },
    },
  ];

  return { columns };
};

export default useColumns;
