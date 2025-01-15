import { Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { formatDate } from 'src/libs/date';
import { Country } from 'src/types/basicData/country';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Country>[] = [
    {
      accessorKey: 'id',
      header: t('Dept ID'),
    },
    {
      accessorKey: 'deptStop',
      header: t('Dept Stop'),
    },
    {
      accessorKey: 'deptName',
      header: t('Dept Name'),
    },
    {
      accessorKey: 'manager',
      header: t('Manager'),
    },
    {
      accessorKey: 'timeUpdate',
      header: t('Time Update'),
      Cell: ({ renderedCellValue }) => {
        return (
          <Typography>{formatDate(new Date(Number(renderedCellValue)).toString())}</Typography>
        );
      },
    },
    {
      accessorKey: 'Use',
      header: t('Use'),
    },
    {
      accessorKey: 'userUpdate',
      header: t('User Update'),
    },
  ];

  return { columns };
};

export default useColumns;
