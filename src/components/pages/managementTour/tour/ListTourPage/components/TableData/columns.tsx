import { colors, IconButton } from '@mui/material';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import CheckinPermission from 'src/components/CheckinPermission';
import { Icon } from 'src/components/icons';
import { formatDate } from 'src/libs/date';
import { formatMoney } from 'src/libs/utils';
import { Tour } from 'src/types/managementTour/tour';
import { ActionEnum } from 'src/types/user';

import { useAPITourListContext } from '../../context/provider';

const ActionColumn = ({ tour }: { tour: Tour }) => {
  const { onSetTourCopy, onSetTourCut } = useAPITourListContext();

  return (
    <Box display='flex' gap={0.5}>
      <CheckinPermission actions={[ActionEnum.COPY]}>
        <IconButton size='small' onClick={() => onSetTourCopy(tour)}>
          <Icon name='copy' sx={{ color: colors.blue[900], width: 20, height: 20 }} />
        </IconButton>
      </CheckinPermission>

      <CheckinPermission actions={[ActionEnum.CUT]}>
        <IconButton size='small' onClick={() => onSetTourCut(tour)}>
          <Icon name='cut' sx={{ color: colors.blue[900], width: 20, height: 20 }} />
        </IconButton>
      </CheckinPermission>
    </Box>
  );
};

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Tour>[] = [
    {
      accessorKey: 'action',
      header: t('Action'),
      size: 100,
      enableSorting: false,
      enableColumnActions: false,
      Cell: ({ row }) => {
        return <ActionColumn tour={row.original} />;
      },
    },
    {
      accessorKey: 'tourCode',
      header: t('Tour Code'),
      size: 300,
      Cell: ({ row }) => {
        return <Typography sx={{ fontWeight: 800 }}>{row.original.tourCode}</Typography>;
      },
    },
    {
      accessorKey: 'departureDate',
      header: t('Depart Date'),
      Cell: ({ row }) => {
        return <Typography>{formatDate(row.original.departureDate)}</Typography>;
      },
    },
    {
      accessorKey: 'returnDate',
      header: t('Return Day'),
      Cell: ({ row }) => {
        return <Typography>{formatDate(row.original.returnDate)}</Typography>;
      },
    },
    {
      accessorKey: 'adultPrice',
      header: t('Adult Price'),
      Cell: ({ row }) => {
        return <Typography color='green'>{formatMoney(row.original.adultPrice)}</Typography>;
      },
    },
    {
      accessorKey: 'childPrice',
      header: t('Child Price'),
      Cell: ({ row }) => {
        return <Typography color='green'>{formatMoney(row.original.childPrice)}</Typography>;
      },
    },
    {
      accessorKey: 'infantPrice',
      header: t('Infant Price'),
      Cell: ({ row }) => {
        return <Typography color='green'>{formatMoney(row.original.infantPrice)}</Typography>;
      },
    },

    {
      accessorKey: 'toddlerPrice',
      header: t('Toddler Price'),
      Cell: ({ row }) => {
        return <Typography color='green'>{formatMoney(row.original.toddlerPrice)}</Typography>;
      },
    },

    {
      accessorKey: 'tipFee',
      header: t('Price Tips'),
      Cell: ({ row }) => {
        return <Typography color='green'>{formatMoney(row.original.tipFee)}</Typography>;
      },
    },
    {
      accessorKey: 'visaFee',
      header: t('Visa Fees'),
      Cell: ({ row }) => {
        return <Typography color='green'>{formatMoney(row.original.visaFee)}</Typography>;
      },
    },
    {
      accessorKey: 'totalTicket',
      header: t('Total Ticket'),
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
      accessorKey: 'bookingTickets',
      header: t('Booking Total'),
    },
    {
      accessorKey: 'askTotal',
      header: t('Ask Total'),
    },
    {
      accessorKey: 'totalRevenue',
      header: t('Total Revenue'),
      Cell: ({ row }) => {
        return <Typography color='green'>{formatMoney(row.original.totalRevenue)}</Typography>;
      },
    },
  ];

  return { columns };
};

export default useColumns;
