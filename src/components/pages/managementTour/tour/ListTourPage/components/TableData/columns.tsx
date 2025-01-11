import { Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { formatDate } from 'src/libs/date';
import { Tour } from 'src/types/managementTour/tour';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Tour>[] = [
    {
      accessorKey: 'tourCode',
      header: t('Tour Code'),
    },
    {
      accessorKey: 'departDate',
      header: t('Depart Date'),
    },
    {
      accessorKey: 'returnDay',
      header: t('Return Day'),
    },
    {
      accessorKey: 'priceSell',
      header: t('Price Sell'),
    },
    {
      accessorKey: 'priceTips',
      header: t('Price Tips'),
    },
    {
      accessorKey: 'visaFees',
      header: t('Visa Fees'),
    },
    {
      accessorKey: 'totalTicket',
      header: t('Total Ticket'),
    },
    {
      accessorKey: 'totalSell',
      header: t('Total Sell'),
    },
    {
      accessorKey: 'groupTickets',
      header: t('Group Tickets'),
    },
    {
      accessorKey: 'singleTicket',
      header: t('Single Tickets'),
    },
    {
      accessorKey: 'bookingTotal',
      header: t('Booking Total'),
    },
    {
      accessorKey: 'askTotal',
      header: t('Ask Total'),
    },
    {
      accessorKey: 'totalPrice',
      header: t('Total Price'),
    },
  ];

  return { columns };
};

export default useColumns;
