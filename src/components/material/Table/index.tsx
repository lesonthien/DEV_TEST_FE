import { Box, colors } from '@mui/material';
import {
  MaterialReactTable,
  MRT_ColumnDef,
  MRT_RowData,
  MRT_TableOptions,
  useMaterialReactTable,
} from 'material-react-table';
import { useEffect, useMemo, useState } from 'react';
import { useData, useLoading } from 'src/context/dataContext/hooksContext';
import { useLimit } from 'src/context/filterContext/hooksContext';
import { useAPIFilterContext } from 'src/context/filterContext/provider';

import PagingTable from './PagingTable';

export type PropsTable<T extends MRT_RowData> = MRT_TableOptions<T> & {
  hiddenFooter?: boolean;
};

export default function Table<T extends MRT_RowData>(props: PropsTable<T>) {
  const limit = useLimit();
  const { total } = useData();
  const isLoading = useLoading();

  const columns = useMemo<MRT_ColumnDef<T>[]>(() => props.columns, [props.columns]);
  const [sorting, setSorting] = useState<any[]>([]);
  const { onUpdateSort } = useAPIFilterContext();

  const table = useMaterialReactTable({
    enableRowNumbers: true,
    muiTableContainerProps: { sx: { maxHeight: 'calc(100vh - 240px)' } },
    muiTableBodyRowProps: ({ staticRowIndex }) => {
      return {
        sx: {
          backgroundColor: staticRowIndex % 2 === 0 ? colors.grey[50] : 'white',
          ':hover': {
            backgroundColor: colors.lightBlue[100],
          },
        },
      };
    },
    enableColumnOrdering: false,
    enableGlobalFilter: false,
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

    onSortingChange: setSorting as any,
    pageCount: Math.round(total / limit) + 1,
    ...props,

    state: {
      sorting,
      showProgressBars: isLoading,
      ...props.state,
    },
    columns,
    renderBottomToolbar: !props.hiddenFooter && <PagingTable />,
  });

  useEffect(() => {
    if (sorting?.[0]) {
      onUpdateSort({ by: sorting[0].desc === true ? 'DESC' : 'ASC', field: sorting[0].id });
    }
  }, [onUpdateSort, sorting]);

  return (
    <Box display='grid' gap={1}>
      <MaterialReactTable table={table} />
    </Box>
  );
}
