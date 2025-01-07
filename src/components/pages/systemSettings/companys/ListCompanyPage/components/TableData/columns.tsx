import { Typography } from '@mui/material';
import useTranslation from 'next-translate/useTranslation';
import { formatMoney } from 'src/libs/utils';

const useColumns = () => {
  const { t } = useTranslation();

  const columns = [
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
    },
    {
      field: 'user.fullname',
      headerName: t('Company Name'),
      minWidth: 300,
    },

    {
      field: 'user.email',
      headerName: t('Phone Number'),
      minWidth: 300,
    },
  ];

  return { columns };
};

export default useColumns;
