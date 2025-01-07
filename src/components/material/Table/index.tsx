import {
  MaterialReactTable,
  MRT_ColumnDef,
  MRT_RowData,
  MRT_TableOptions,
  useMaterialReactTable,
} from 'material-react-table';
import { useMemo } from 'react';
import PagingTable from './PagingTable';
import { colors } from '@mui/material';
import { useLoading } from 'src/context/filterContext/hooksContext';

export type PropsTable<T extends MRT_RowData> = MRT_TableOptions<T> & {};

export default function Table<T extends MRT_RowData>(props: PropsTable<T>) {
  const columns = useMemo<MRT_ColumnDef<T>[]>(() => props.columns, [props.columns]);
  const isLoading = useLoading();

  const table = useMaterialReactTable({
    ...props,
    enableColumnOrdering: false,
    enableGlobalFilter: false,
    columns,
    muiPaginationProps: {
      color: 'primary',
      shape: 'rounded',
      showRowsPerPage: false,
      variant: 'outlined',
    },
    paginationDisplayMode: 'pages',
    manualPagination: true,
    enablePagination: false,
    enableStickyHeader: true,
    muiTableContainerProps: { sx: { maxHeight: 'calc(100vh - 330px)' } },
    enableColumnPinning: true,
    enableRowNumbers: true,
    muiTableBodyRowProps: ({ staticRowIndex }) => {
      return {
        sx: {
          backgroundColor: staticRowIndex % 2 === 0 ? colors.grey[100] : 'white',
        },
      };
    },
    state: {
      isLoading,
    },
  });

  return (
    <>
      <MaterialReactTable table={table} />

      <PagingTable />
    </>
  );
}
