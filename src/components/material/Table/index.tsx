import { useMemo, useRef } from 'react';
import {
  MaterialReactTable,
  useMaterialReactTable,
  MRT_ColumnDef,
  MRT_RowData,
  MRT_TableOptions,
  MRT_ColumnVirtualizer,
} from 'material-react-table';
import PagingTable from './PagingTable';

export type PropsTable<T extends MRT_RowData> = MRT_TableOptions<T> & {};

export default function Table<T extends MRT_RowData>(props: PropsTable<T>) {
  const columnVirtualizerInstanceRef = useRef<MRT_ColumnVirtualizer>(null);
  const columns = useMemo<MRT_ColumnDef<T>[]>(() => props.columns, [props.columns]);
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
    muiTableContainerProps: { sx: { maxHeight: 'calc(100vh - 370px)' } },
    state: {
      density: 'compact',
    },
    columnVirtualizerOptions: { overscan: 2 },
    columnVirtualizerInstanceRef,
    enableColumnVirtualization: true,
    enableColumnPinning: true,
    enableColumnResizing: false,
    enableRowNumbers: true,
  });

  return (
    <>
      <MaterialReactTable table={table} />

      <PagingTable />
    </>
  );
}
