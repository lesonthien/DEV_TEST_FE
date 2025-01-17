import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { Company } from 'src/types/systemSettings/company';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Company>[] = [
    {
      accessorKey: 'factNo',
      header: t('Comany ID'),
    },
    {
      accessorKey: 'factName',
      header: t('Name'),
    },
    {
      accessorKey: 'ipUpd',
      header: t('IP Update'),
    },
    {
      accessorKey: 'taxNo',
      header: t('Tax No'),
    },
    {
      accessorKey: 'userId',
      header: t('User ID'),
    },
  ];

  return { columns };
};

export default useColumns;
