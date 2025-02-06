import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import Table from 'src/components/material/Table';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { useLimit, usePage, useSort } from 'src/context/filterContext/hooksContext';
import { useListCustomerBookTour } from 'src/services/managementTour/tour/getListCustomerBookTour';

import useColumns from './columns';

const CustomerBookTable = () => {
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();
  const { columns } = useColumns();
  const params = useParams();
  const { onUpdateData, onUpdateLoading } = useAPIDataContext();

  const { data, isFetching, total } = useListCustomerBookTour({
    limit: limit,
    page: page,
    keySort: sort?.field,
    typeSort: sort?.by,
    tourId: params.tourId as string,
  });

  useEffect(() => {
    if (data) {
      onUpdateData({ rows: data, total });
    }
    onUpdateLoading(isFetching);
  }, [data, isFetching, onUpdateData, onUpdateLoading, total]);

  return (
    <Table
      data={data}
      columns={columns}
      enableTopToolbar={false}
      muiTableContainerProps={{ sx: { maxHeight: 'calc(100vh - 310px)' } }}
    />
  );
};

export default CustomerBookTable;
