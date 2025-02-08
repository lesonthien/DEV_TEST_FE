import { useParams } from 'next/navigation';
import { useEffect } from 'react';
import Table from 'src/components/material/Table';
import { useAPIDataContext } from 'src/context/dataContext/provider';
import { useLimit, usePage, useSort } from 'src/context/filterContext/hooksContext';
import { useListCustomerOrderTour } from 'src/services/managementTour/tour/getListCustomerOrderTour';

import useColumns from './columns';
import ActionHeader from './components/ActionHeader';

const CustomerOrderTable = ({ name }: { name: string }) => {
  const page = usePage();
  console.log('render', name);

  const limit = useLimit();
  const sort = useSort();
  const { columns } = useColumns();
  const params = useParams();
  const { onUpdateData, onUpdateLoading } = useAPIDataContext();

  const { data, isFetching, total } = useListCustomerOrderTour({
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
      muiTableContainerProps={{ sx: { maxHeight: 'calc(100vh - 310px)' } }}
      state={{
        density: 'compact',
      }}
      renderTopToolbarCustomActions={() => <ActionHeader />}
    />
  );
};

export default CustomerOrderTable;
