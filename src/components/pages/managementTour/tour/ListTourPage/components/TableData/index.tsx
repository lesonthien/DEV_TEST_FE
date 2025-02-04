import { Box } from '@mui/material';
import { MRT_RowVirtualizer } from 'material-react-table';
import { useCallback, useEffect, useMemo, useRef, type UIEvent } from 'react';
import Table from 'src/components/material/Table';
import { DATE_FORMAT_API } from 'src/constants/constants';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import {
  useFilterObjectContext,
  useLimit,
  usePage,
  useSort,
} from 'src/context/filterContext/hooksContext';
import { formatDate } from 'src/libs/date';
import useListTour from 'src/services/managementTour/tour/getListTour';
import { FilterTourRequest } from 'src/types/managementTour/tour';

import { Routes } from 'src/constants/route';
import { formatString } from 'src/libs/utils';
import useColumns from './columns';
import ActionHeader from './components/ActionHeader';

const ListTourPage = () => {
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();
  const { columns } = useColumns();
  const filter = useFilterObjectContext<FilterTourRequest>();
  const { onUpdateLoading, onUpdateData } = useAPIDataContext();
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const rowVirtualizerInstanceRef = useRef<MRT_RowVirtualizer>(null);

  const { data, isFetching, fetchNextPage } = useListTour({
    limit: limit,
    page: page,
    keySort: sort?.field,
    typeSort: sort?.by,
    routeId: filter?.routeId,
    destinationId: filter.destinationId,
    endDate: formatDate(filter.endDate, DATE_FORMAT_API),
    startDate: formatDate(filter.startDate, DATE_FORMAT_API),
    destinationType: filter.destinationType,
  });
  const flatData = useMemo(() => data?.pages.flatMap((page) => page.rows) ?? [], [data]);
  const totalDBRowCount = data?.pages?.[0]?.total ?? 0;
  const totalFetched = flatData.length;

  useEffect(() => {
    onUpdateData({ rows: flatData, total: totalDBRowCount });
    onUpdateLoading(isFetching);
  }, [onUpdateData, onUpdateLoading, isFetching, flatData, totalDBRowCount]);

  const fetchMoreOnBottomReached = useCallback(
    (containerRefElement?: HTMLDivElement | null) => {
      if (containerRefElement) {
        const { scrollHeight, scrollTop, clientHeight } = containerRefElement;
        if (
          scrollHeight - scrollTop - clientHeight < 200 &&
          !isFetching &&
          totalFetched < totalDBRowCount
        ) {
          fetchNextPage();
        }
      }
    },
    [fetchNextPage, isFetching, totalFetched, totalDBRowCount],
  );

  useEffect(() => {
    try {
      rowVirtualizerInstanceRef.current?.scrollToIndex?.(0);
    } catch (error) {
      console.error(error);
    }
  }, []);

  return (
    <Box display='grid' gap={1}>
      <ActionHeader />

      <Table
        data={flatData}
        columns={columns}
        muiTableContainerProps={{
          ref: tableContainerRef,
          sx: { height: `calc(100vh - 340px)` },
          onScroll: (event: UIEvent<HTMLDivElement>) =>
            fetchMoreOnBottomReached(event.target as HTMLDivElement),
        }}
        rowVirtualizerInstanceRef={rowVirtualizerInstanceRef}
        rowVirtualizerOptions={{ overscan: 4 }}
        hiddenFooter
        muiTableBodyRowProps={({ row }) => {
          return {
            onDoubleClick: () => {
              const url = formatString(Routes.MANAGEMENT_TOUR_DETAIL, {
                tourId: row.original.tourId,
              });
              window.open(url, '_blank');
            },
          };
        }}
      />
    </Box>
  );
};

export default ListTourPage;
