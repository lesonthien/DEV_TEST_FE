import { Typography } from '@mui/material';
import { parse } from 'date-fns';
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
        if (!row.original.dateOfBirth) {
          return null;
        }
        const dateStr = row.original.dateOfBirth;
        const parsedDate = parse(dateStr, 'dd/MM/yyyy', new Date());
        return <Typography>{formatDate(parsedDate, DATE_FORMAT_DATE_OF_BIRTH)}</Typography>;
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
