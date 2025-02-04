import { useEffect } from 'react';
import Table from 'src/components/material/Table';
import { useAPIDataContext } from 'src/context/dataContext/provider';

// import { useLimit, usePage, useSort } from 'src/context/filterContext/hooksContext';
import useColumns from './columns';

const CustomerTable = () => {
  const { onUpdateData, onUpdateLoading } = useAPIDataContext();
  // const page = usePage();
  // const limit = useLimit();
  // const sort = useSort();
  const { columns } = useColumns();

  // const { data, isFetching, total } = useListCountry({
  //   limit: limit,
  //   page: page,
  //   keySort: sort?.field,
  //   typeSort: sort?.by,
  // });

  useEffect(() => {
    onUpdateData({ rows: [], total: 0 });
  }, [onUpdateData, onUpdateLoading]);

  return (
    <Table
      data={[]}
      columns={columns}
      enableRowVirtualization={true}
      enableToolbarInternalActions={false}
      enableTopToolbar={false}
      hiddenFooter
    />
  );
};

export default CustomerTable;
