import { Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { Customer } from 'src/types/customer';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Customer>[] = [
    {
      accessorKey: 'fullName',
      header: t('Nhân viên xử lý'),
      size: 100,
      Cell: ({ row }) => {
        return <Typography fontWeight='bold'>{row.original.fullName}</Typography>;
      },
    },
    {
      accessorKey: 'agency',
      header: t('Trạng thái'),
      size: 100,
      Cell: ({ row }) => {
        return <Typography fontWeight='bold'>Giữ chỗ</Typography>;
      },
    },
    {
      accessorKey: 'agency',
      header: t('Thanh toán'),
      size: 100,
      Cell: ({ row }) => {
        return (
          <Typography fontWeight='bold' color='success'>
            Đã thanh toán
          </Typography>
        );
      },
    },
  ];

  return { columns };
};

export default useColumns;

const data = [
  {
    groupId: 123,
    status: 'Giữ chỗ',
    paymentStatus: 'Đã Thanh toán',
    employee: {
      fullName: 'Nguyễn văn a',
      userId: '123',
    },
  },
  {
    groupId: 123,
    status: 'Giữ chỗ',
    paymentStatus: 'Đã Thanh toán',
    employee: {
      fullName: 'Nguyễn văn a',
      userId: '123',
    },
  },
  {
    groupId: 123,
    status: 'Giữ chỗ',
    paymentStatus: 'Đã Thanh toán',
    employee: {
      fullName: 'Nguyễn văn a',
      userId: '123',
    },
  },
];
