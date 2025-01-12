import Table from 'src/components/material/Table';
import useListDestination from 'src/services/managementTour/destination/getListDestination';
import { Destination } from 'src/types/managementTour/destination';

const DestinationFilter = () => {
  const { data } = useListDestination({
    branchId: 'CN01',
    deptNo: 'OB',
    factId: 'F001',
    limit: 100,
    page: 1,
    startDate: '2025-01-01',
  });

  return (
    <Table
      columns={[
        { header: 'Destination', accessorKey: 'destinationName', enableColumnActions: false },
      ]}
      data={data}
      enableExpandAll={true}
      enableToolbarInternalActions={false}
      enableRowNumbers={false}
      hiddenFooter={true}
      enableBottomToolbar={false}
      enableTopToolbar={false}
      renderDetailPanel={({ row }) => {
        return <DetailDestination {...row.original} />;
      }}
      muiTableBodyRowProps={undefined}
      muiTableContainerProps={{
        sx: { maxHeight: 'calc(100vh - 260px)' },
      }}
    />
  );
};

const DetailDestination = (row: Destination) => {
  const { data } = useListDestination({
    branchId: 'CN01',
    deptNo: 'OB',
    factId: 'F001',
    limit: 100,
    page: 1,
    startDate: '2025-01-01',
    destinationId: row.destinationId,
  });

  return (
    <Table
      columns={[{ header: 'Destination', accessorKey: 'destinationName' }]}
      data={data}
      enableTableHead={false}
      enableToolbarInternalActions={false}
      enableRowNumbers={false}
      hiddenFooter={true}
      enableBottomToolbar={false}
      enableTopToolbar={false}
      muiTableBodyRowProps={undefined}
      muiTableContainerProps={undefined}
    />
  );
};

export default DestinationFilter;
