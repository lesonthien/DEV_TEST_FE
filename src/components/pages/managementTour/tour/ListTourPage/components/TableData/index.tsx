import { Box, colors } from '@mui/material';
import { MRT_RowVirtualizer, MRT_TopToolbar } from 'material-react-table';
import { useCallback, useEffect, useMemo, useRef, type UIEvent } from 'react';
import Table from 'src/components/material/Table';
import { DATE_FORMAT_API } from 'src/constants/constants';
import { Routes } from 'src/constants/route';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import {
  useFilterObjectContext,
  useLimit,
  usePage,
  useSort,
} from 'src/context/filterContext/hooksContext';
import { formatDate } from 'src/libs/date';
import { formatString } from 'src/libs/utils';
import useListTour from 'src/services/managementTour/tour/getListTour';
import { FilterTourRequest } from 'src/types/managementTour/tour';

import { useTourClickOpenDetailContext } from '../../context/hooksContext';
import { useAPITourListContext } from '../../context/provider';
import useColumns from './columns';
import ActionHeader from './components/ActionHeader';
import { getColorRecordTour } from './helper';

const ListTourPage = () => {
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();
  const { columns } = useColumns();
  const tableContainerRef = useRef<HTMLDivElement>(null);
  const rowVirtualizerInstanceRef = useRef<MRT_RowVirtualizer>(null);
  const { onSetTourClickOpenDetail } = useAPITourListContext();
  const { onUpdateLoading, onUpdateData, onSetFunctionRefreshData } = useAPIDataContext();
  const filter = useFilterObjectContext<FilterTourRequest>();

  const tourClickOpenDetail = useTourClickOpenDetailContext();

  const { data, isFetching, fetchNextPage, refetch } = useListTour({
    limit: limit,
    page: page + 1,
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
    const container = tableContainerRef.current;
    if (container) {
      container.scrollTop = 0;
    }
  }, [filter.destinationId, filter?.routeId]);

  useEffect(() => {
    onUpdateData({ rows: flatData, total: totalDBRowCount });
    onUpdateLoading(isFetching);
    onSetFunctionRefreshData(refetch);
  }, [
    onUpdateData,
    onUpdateLoading,
    isFetching,
    flatData,
    totalDBRowCount,
    onSetFunctionRefreshData,
    refetch,
  ]);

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
      <Table
        data={flatData}
        columns={columns}
        muiTableContainerProps={{
          ref: tableContainerRef,
          sx: { height: `calc(100vh - 310px)` },
          onScroll: (event: UIEvent<HTMLDivElement>) =>
            fetchMoreOnBottomReached(event.target as HTMLDivElement),
        }}
        rowVirtualizerInstanceRef={rowVirtualizerInstanceRef}
        rowVirtualizerOptions={{ overscan: 4 }}
        hiddenFooter
        muiTableBodyRowProps={({ row, staticRowIndex }) => {
          return {
            onDoubleClick: () => {
              const url = formatString(Routes.MANAGEMENT_TOUR_DETAIL, {
                tourId: row.original.tourId,
              });
              onSetTourClickOpenDetail(row.original);
              window.open(url, '_blank');
            },
            sx: {
              backgroundColor:
                tourClickOpenDetail?.tourId === row.original.tourId
                  ? colors.lightBlue[100]
                  : getColorRecordTour(row.original)
                    ? getColorRecordTour(row.original)
                    : staticRowIndex % 2 === 0
                      ? colors.grey[100]
                      : 'white',
              ':hover': {
                backgroundColor: colors.lightBlue[50],
              },
            },
          };
        }}
        renderTopToolbar={(props) => (
          <Box position='relative'>
            <Box position='absolute' top={0} zIndex={100}>
              <ActionHeader />
            </Box>

            <Box flex={1}>
              <MRT_TopToolbar {...props} />
            </Box>
          </Box>
        )}
      />
    </Box>
  );
};

export default ListTourPage;
