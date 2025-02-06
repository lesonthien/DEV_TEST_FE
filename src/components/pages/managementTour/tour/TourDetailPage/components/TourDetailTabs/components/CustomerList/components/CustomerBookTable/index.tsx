import { useParams } from 'next/navigation';
import Table from 'src/components/material/Table';
import { useLimit, usePage, useSort } from 'src/context/filterContext/hooksContext';
import { useListCustomerBookTour } from 'src/services/managementTour/tour/getListCustomerBookTour';

import useColumns from './columns';

const CustomerBookTable = () => {
  const page = usePage();
  const limit = useLimit();
  const sort = useSort();
  const { columns } = useColumns();
  const params = useParams();

  const { data, isFetching, isLoading } = useListCustomerBookTour({
    limit: limit,
    page: page,
    keySort: sort?.field,
    typeSort: sort?.by,
    tourId: params.tourId as string,
  });

  return (
    <Table
      data={data}
      columns={columns}
      enableTopToolbar={false}
      hiddenFooter
      state={{ isLoading: isFetching || isLoading }}
    />
  );
};

export default CustomerBookTable;
