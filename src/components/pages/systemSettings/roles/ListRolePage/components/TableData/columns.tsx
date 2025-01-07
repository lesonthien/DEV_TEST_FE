import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { Role } from 'src/types/systemSettings/role';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Role>[] = [
    {
      accessorKey: 'id',
      header: t('Role ID'),
    },
    {
      accessorKey: 'roleName',
      header: t('Role Name'),
    },
    {
      accessorKey: 'userUpdated',
      header: t('User Update'),
    },
    {
      accessorKey: 'createdDate',
      header: t('Create Date'),
    },
    {
      accessorKey: 'updatedDate',
      header: t('Update Date'),
    },
  ];

  return { columns };
};

export default useColumns;
