import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { Customer } from 'src/types/customer';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Customer>[] = [
    {
      accessorKey: 'fullName',
      header: t('Full Name'),
    },
    {
      accessorKey: 'birthdate',
      header: t('Birth Date'),
    },
  ];

  return { columns };
};

export default useColumns;
