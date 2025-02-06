
import { Checkbox, Typography } from '@mui/material';
import { MRT_ColumnDef } from 'material-react-table';
import useTranslation from 'next-translate/useTranslation';
import { formatDate } from 'src/libs/date';
import { Market } from 'src/types/basicData/market';

const useColumns = () => {
  const { t } = useTranslation();

  const columns: MRT_ColumnDef<Market>[] = [
    {
      accessorKey: 'factNo',
      header: t('factNo'),

    },
    {
      accessorKey: 'id',
      header: t('Code'),
      muiTableBodyCellProps: { sx: { width: "100px" } }, // Chỉ giữ lại chiều rộng
      muiTableHeadCellProps: { sx: { width: "100px" } },
    },
    {
      accessorKey: 'name',
      header: t('Market Name'),
      muiTableBodyCellProps: { sx: { width: "400px" } }, // Chỉ giữ lại chiều rộng
      muiTableHeadCellProps: { sx: { width: "400px" } },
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
