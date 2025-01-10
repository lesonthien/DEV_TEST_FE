import { Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { UserRecord } from 'src/types/user';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<UserRecord>[] = [
    {
      accessorKey: 'role.roleName',
      header: t('Role'),
      Cell: ({ row }) => {
        return <Typography>{row.original.roleInfo?.roleName}</Typography>;
      },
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
