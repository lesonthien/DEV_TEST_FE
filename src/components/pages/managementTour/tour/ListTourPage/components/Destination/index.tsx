import Table from 'src/components/material/Table';

const data = [
  {
    name: 'Úc',
    destinationId: '1',
  },
  {
    name: 'Mỹ',
    destinationId: '2',
  },
  {
    name: 'Việt Nam',
    destinationId: '3',
  },
  {
    name: 'Hàn Quốc',
    destinationId: '4',
  },
  {
    name: 'Nhật bản',
    destinationId: '5',
  },
];

const Destination = () => {
  return (
    <Table
      columns={[{ header: 'Destination', accessorKey: 'name', enableColumnActions: false }]}
      data={data}
      enableExpandAll={true}
      enableToolbarInternalActions={false}
      enableRowNumbers={false}
      hiddenFooter={true}
      enableBottomToolbar={false}
      enableTopToolbar={false}
      renderDetailPanel={({ row }) => {
        return <DetailDestination />;
      }}
      muiTableBodyRowProps={undefined}
      muiTableContainerProps={{
        sx: { maxHeight: 'calc(100vh - 130px)' },
      }}
    />
  );
};

const DetailDestination = () => {
  return (
    <Table
      columns={[{ header: 'Tour Name', accessorKey: 'name' }]}
      data={[{ name: '1231' }, { name: '1231' }, { name: '1231' }]}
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

export default Destination;
