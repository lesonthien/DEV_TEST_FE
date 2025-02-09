import { Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { formatMoney } from 'src/libs/utils';
import { Planned } from 'src/types/basicData/planned';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Planned>[] = [
    {
      accessorKey: 'deptNo',
      header: t('Department Code'),
    },
    {
      accessorKey: 'month',
      header: t('month'),
    },
    {
      accessorKey: 'planSale',
      header: t('Plannes Sales'),
      Cell: ({ row }) => {
        return (
          <Typography fontWeight={700} color='success'>
            {formatMoney(row.original.planSale)}
          </Typography>
        );
      },
    },
  ];

  return { columns };
};

export default useColumns;
