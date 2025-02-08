import { colors } from '@mui/material';
import { useParams } from 'next/navigation';
import React, { useEffect } from 'react';
import Table from 'src/components/material/Table';
import { DataContextProvider, useAPIDataContext } from 'src/context/dataContext/provider';
import { useLimit, usePage, useSort } from 'src/context/filterContext/hooksContext';
import { FilterContextProvider } from 'src/context/filterContext/provider';
import { useListCustomerBookTour } from 'src/services/managementTour/tour/getListCustomerBookTour';

import useColumns from './columns';
import CustomerOrderTable from './components/CustomerOrderTable';

const CustomerOrderTableMemo = React.memo(CustomerOrderTable);

const EmployeeHandleTable = () => {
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
      enableRowNumbers={false}
      muiTableContainerProps={{ sx: { maxHeight: 'calc(100vh - 240px)' } }}
      renderDetailPanel={({ row }) => {
        return (
          <FilterContextProvider key={`${row.original.fullName}-filter`}>
            <DataContextProvider key={`${row.original.fullName}-data`}>
              <CustomerOrderTableMemo key={row.original.fullName} name={row.original.fullName} />
            </DataContextProvider>
          </FilterContextProvider>
        );
      }}
      muiTableBodyRowProps={({}) => {
        return {
          sx: {
            backgroundColor: 'white',
            ':hover': {
              backgroundColor: colors.lightBlue[100],
            },
          },
        };
      }}
      muiDetailPanelProps={{
        sx: {
          backgroundColor: 'grey.300',
        },
      }}
    />
  );
};

export default EmployeeHandleTable;
