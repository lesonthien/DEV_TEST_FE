
import { Checkbox, Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { formatDate } from 'src/libs/date';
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
    },    
   
  ];

  return { columns };
};

export default useColumns;
