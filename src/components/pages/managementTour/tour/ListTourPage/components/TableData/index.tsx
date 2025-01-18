import { useEffect } from 'react';
import Table from 'src/components/material/Table';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import useColumns from './columns';
import {
  usePage,
  useLimit,
  useSort,
  useFilterObjectContext,
} from 'src/context/filterContext/hooksContext';
import useListTour from 'src/services/managementTour/tour/getListTour';
import { FilterTourRequest } from 'src/types/managementTour/tour';
import { formatDate } from 'src/libs/date';
import { DATE_FORMAT_API } from 'src/constants/constants';
import { DestinationEnum } from 'src/types/managementTour/destination';

const ListTourPage = () => {
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();
  const { columns } = useColumns();
  const filter = useFilterObjectContext<FilterTourRequest>();
  const { onUpdateLoading, onUpdateData } = useAPIDataContext();

  const { data, isFetching, total } = useListTour({
    limit: limit,
    page: page,
    keySort: sort?.field,
    typeSort: sort?.by,
    routeId: '',
    destinationId: filter.destinationId,
    endDate: formatDate(filter.endDate, DATE_FORMAT_API),
    startDate: formatDate(filter.startDate, DATE_FORMAT_API),
    destinationType: filter.destinationType,
  });

  useEffect(() => {
    onUpdateData({ rows: [], total });
    onUpdateLoading(isFetching);
  }, [onUpdateData, onUpdateLoading, isFetching]);

  return (
    <Table
      data={data}
      columns={columns}
      enableRowVirtualization={true}
      muiTableContainerProps={{
        sx: { maxHeight: 'calc(100vh - 600px)' },
      }}
    />
  );
};

export default ListTourPage;
