import { Box, colors } from '@mui/material';
import {
  MaterialReactTable,
  MRT_ColumnDef,
  MRT_RowData,
  MRT_TableOptions,
  useMaterialReactTable,
} from 'material-react-table';
import { useEffect, useMemo, useState } from 'react';
import { useData } from 'src/context/dataContext/hooksContext';
import { useLimit, useLoading } from 'src/context/filterContext/hooksContext';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import PagingTable from './PagingTable';

export type PropsTable<T extends MRT_RowData> = MRT_TableOptions<T> & {
  hiddenFooter?: boolean;
};

export default function Table<T extends MRT_RowData>(props: PropsTable<T>) {
  // const page = usePage();
  const limit = useLimit();
  const { total } = useData();
  const isLoading = useLoading();

  const columns = useMemo<MRT_ColumnDef<T>[]>(() => props.columns, [props.columns]);
  const [sorting, setSorting] = useState<any[]>([]);
  // const [pagination, setPagination] = useState<MRT_PaginationState>({
  //   pageIndex: page,
  //   pageSize: 20,
  // });

  const { onUpdateSort } = useAPIFilterContext();

  const table = useMaterialReactTable({
    muiTableBodyRowProps: ({ staticRowIndex }) => {
      return {
        sx: {
          backgroundColor: staticRowIndex % 2 === 0 ? colors.grey[100] : 'white',
        },
      };
    },
    enableRowNumbers: true,
    muiTableContainerProps: { sx: { maxHeight: 'calc(100vh - 240px)' } },
    enableBottomToolbar: false,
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
    enableColumnPinning: true,
    state: {
      isLoading,
      sorting,
    },
    onSortingChange: setSorting as any,
    // onPaginationChange: setPagination as any,
    pageCount: Math.round(total / limit) + 1,
  });

  useEffect(() => {
    if (sorting?.[0]) {
      onUpdateSort({ by: sorting[0].desc === true ? 'DESC' : 'ASC', field: sorting[0].id });
    }
  }, [onUpdateSort, sorting]);

  return (
    <Box display='grid' gap={1}>
      <MaterialReactTable table={table} />
      {!props?.hiddenFooter && <PagingTable />}
    </Box>
  );
}
