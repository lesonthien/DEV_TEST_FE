import { Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { DATE_FORMAT_DATE_OF_BIRTH } from 'src/constants/constants';
import { formatDate } from 'src/libs/date';
import { Customer } from 'src/types/customer';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Customer>[] = [
    {
      accessorKey: 'fullName',
      header: t('Full Name'),
    },
    {
      accessorKey: 'dateOfBirth',
      header: t('Birth Date'),
      Cell: ({ row }) => {
        return (
          <Typography>{formatDate(row.original.dateOfBirth, DATE_FORMAT_DATE_OF_BIRTH)}</Typography>
        );
      },
    },
    {
      accessorKey: 'phoneNumber',
      header: t('Phone number'),
    },
    {
      accessorKey: 'ticketType',
      header: t('Ticket type'),
    },
    {
      accessorKey: 'roomType',
      header: t('Room type'),
    },
    {
      accessorKey: 'seatNumber',
      header: t('Seat number'),
    },
  ];

  return { columns };
};

export default useColumns;
