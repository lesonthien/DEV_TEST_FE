import {
  MaterialReactTable,
  MRT_ColumnDef,
  MRT_RowData,
  MRT_TableOptions,
  useMaterialReactTable,
} from 'material-react-table';
import { useEffect, useMemo, useState } from 'react';
import PagingTable from './PagingTable';
import { colors } from '@mui/material';
import { useLoading } from 'src/context/filterContext/hooksContext';
import { useAPIFilterContext } from 'src/context/filterContext/provider';

export type PropsTable<T extends MRT_RowData> = MRT_TableOptions<T> & {};

export default function Table<T extends MRT_RowData>(props: PropsTable<T>) {
  const columns = useMemo<MRT_ColumnDef<T>[]>(() => props.columns, [props.columns]);
  const [sorting, setSorting] = useState<any[]>([]);
  const isLoading = useLoading();
  const { onUpdateSort } = useAPIFilterContext();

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
    manualSorting: true,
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
      sorting,
    },
    onSortingChange: setSorting as any,
  });

  useEffect(() => {
    if (sorting?.[0]) {
      onUpdateSort({ by: sorting[0].desc === true ? 'DESC' : 'ASC', field: sorting[0].id });
    }
  }, [onUpdateSort, sorting]);

  return (
    <>
      <MaterialReactTable table={table} />

      <PagingTable />
    </>
  );
}
