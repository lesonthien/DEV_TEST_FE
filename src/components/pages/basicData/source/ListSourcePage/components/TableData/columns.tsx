
import { Checkbox, Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { formatDate } from 'src/libs/date';
import { Source } from 'src/types/basicData/source';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Source>[] = [
    {
      accessorKey: 'id',
      header: t('ID'),
      muiTableBodyCellProps: { sx: { width: "80px" } }, // Chỉ giữ lại chiều rộng
      muiTableHeadCellProps: { sx: { width: "80px" } },
    },
    {
      accessorKey: 'name',
      header: t('Source Name'),
      muiTableBodyCellProps: { sx: { width: "400px" } }, // Chỉ giữ lại chiều rộng
      muiTableHeadCellProps: { sx: { width: "400px" } },
    },
    {
      accessorKey: 'factNo',
      header: t('factNo'),
      enableHiding: true, // Ẩn cột theo mặc định
    },
    {
      accessorKey: 'use',
      header: t('Use'),
      Cell: ({ row }) => (
        <Checkbox checked={row.original.use === '1'} disabled />
      ),
      muiTableBodyCellProps: { sx: { width: "30px" } }, // Chỉ giữ lại chiều rộng
      muiTableHeadCellProps: { sx: { width: "30px" } },
    },
    {
      accessorKey: 'deptStop',
      header: t('Date Stop'),
      Cell: ({ renderedCellValue }) => {
        if (!renderedCellValue) return ""; // Nếu giá trị null hoặc undefined, trả về chuỗi rỗng
        return (
          <Typography>{formatDate(new Date(Number(renderedCellValue)).toString())}</Typography>
        );
      },
    },
    {
      accessorKey: 'userUpdate',
      header: t('Update By User'),
    },
    {
      accessorKey: 'timeUpdate',
      header: t('Time Update'),
      Cell: ({ renderedCellValue }) => {
        if (!renderedCellValue) return "";
        return (
          <Typography>{formatDate(new Date(Number(renderedCellValue)).toString())}</Typography>
        );
      },
    },
  ];

  return { columns };
};

export default useColumns;
