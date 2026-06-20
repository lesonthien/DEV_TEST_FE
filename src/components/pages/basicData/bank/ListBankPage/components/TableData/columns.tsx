import { Box, IconButton, Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { useRouter } from 'next/router';
import { useSnackbar } from 'notistack';
import { useCallback, useState } from 'react';
import CheckinPermission from 'src/components/CheckinPermission';
import { Icon } from 'src/components/icons';
import { AlertAction } from 'src/components/material/Alert/alertDialog/types';
import { Routes } from 'src/constants/route';
import { useRefreshData } from 'src/context/dataContext/hooksContext';
import alertUtil from 'src/helpers/alertUtil';
import { formatDate } from 'src/libs/date';
import { formatString } from 'src/libs/utils';
import useDeleteBank from 'src/services/basicData/bank/deleteBank';
import { Bank } from 'src/types/basicData/bank';
import { ActionEnum } from 'src/types/user';

const ActionColumn = ({ record }: { record: Bank }) => {
  const router = useRouter();
  const { mutateAsync } = useDeleteBank();
  const { enqueueSnackbar } = useSnackbar();
  const [loading, setLoading] = useState(false);
  const refreshData = useRefreshData();

  const handleDelete = useCallback(async () => {
    const alert = await alertUtil.show({
      title: 'Confirm delete',
      content: 'Are you sure delete record?',
    });

    if (alert.action === AlertAction.CONFIRM) {
      setLoading(true);
      mutateAsync({ id: record.id })
        .then(() => {
          enqueueSnackbar('Delete record success!', { variant: 'success' });
          refreshData();
        })
        .catch((error) => {
          enqueueSnackbar(
            error?.response?.data?.message || error?.message || 'Delete record failed!',
            {
              variant: 'error',
            },
          );
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [enqueueSnackbar, mutateAsync, record.id, refreshData]);

  return (
    <Box display='flex' gap={1}>
      <CheckinPermission actions={[ActionEnum.DELETE]}>
        <IconButton onClick={handleDelete}>
          <Icon name='delete' sx={{ color: 'error.main' }} loading={loading} />
        </IconButton>
      </CheckinPermission>

      <CheckinPermission actions={[ActionEnum.DELETE]}>
        <IconButton
          onClick={() =>
            router.push(formatString(Routes.BASIC_DATA_BANK_UPDATE, { id: record.id }))
          }
        >
          <Icon name='edit' sx={{ color: 'primary.main' }} />
        </IconButton>
      </CheckinPermission>
    </Box>
  );
};

const useColumns = () => {
  const { t } = useTranslation();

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
      Cell: ({ row }) => <ActionColumn record={row.original} />,
    },
  ];

  return { columns };
};

export default useColumns;
