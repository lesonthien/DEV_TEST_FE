import { Typography } from '@mui/material';
import { GridColumns } from '@mui/x-data-grid';
import useTranslation from 'next-translate/useTranslation';
import { formatMoney } from 'src/libs/utils';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: GridColumns<any> = [
    {
      field: 'action',
      sortable: false,
      headerName: t('common:action'),
      filterable: false,
      hideable: false,
      groupable: false,
      headerAlign: 'left',
      align: 'left',
      width: 70,
      disableColumnMenu: true,
    },
    {
      field: 'user.phone',
      headerAlign: 'center',
      align: 'center',
      headerName: t('Company No'),
      minWidth: 150,
      renderCell: ({ row }) => {
        return <Typography>{row.user.phone}</Typography>;
      },
    },
    {
      field: 'user.fullname',
      headerName: t('Company Name'),
      minWidth: 300,
    },

    {
      field: 'user.email',
      headerName: t('Phone Number'),
      renderCell: ({ row }) => {
        return <Typography>{row.user.email}</Typography>;
      },
      minWidth: 300,
    },
  ];

  return { columns };
};

export default useColumns;
