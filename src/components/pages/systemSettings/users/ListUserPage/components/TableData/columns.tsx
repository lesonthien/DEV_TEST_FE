import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { UserRecord } from 'src/types/user';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<UserRecord>[] = [
    {
      accessorKey: 'roleInfo.roleName',
      header: t('Role'),
    },
    {
      accessorKey: 'username',
      header: t('User Name'),
    },
    {
      accessorKey: 'fullname',
      header: t('Full Name'),
    },
    {
      accessorKey: 'email',
      header: t('Email'),
    },
    {
      accessorKey: 'phone',
      header: t('Phone Number'),
    },
  ];

  return { columns };
};

export default useColumns;
