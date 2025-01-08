import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { RoleUser } from 'src/types/systemSettings/roleUser';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<RoleUser>[] = [
    {
      accessorKey: 'roleNo',
      header: t('Role No'),
    },
    {
      accessorKey: 'userNo',
      header: t('User No'),
    },
    {
      accessorKey: 'userUpdate',
      header: t('User Update'),
    },
    {
      accessorKey: 'createdDate',
      header: t('Create Date'),
    },
    {
      accessorKey: 'updateDate',
      header: t('Update Date'),
    },
  ];

  return { columns };
};

export default useColumns;
