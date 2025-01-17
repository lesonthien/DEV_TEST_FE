import { MRT_RowSelectionState } from 'material-react-table';
import { useEffect, useState } from 'react';
import Table from 'src/components/material/Table';
import { DATE_FORMAT_API } from 'src/constants/constants';
import { useFilterObjectContext } from 'src/context/filterContext/hooksContext';
import { useAPIFilterContext } from 'src/context/filterContext/provider';
import { formatDate } from 'src/libs/date';
import useListDestination from 'src/services/managementTour/destination/getListDestination';
import { Destination, DestinationEnum } from 'src/types/managementTour/destination';

const DestinationFilter = ({ destinationType }: { destinationType: DestinationEnum }) => {
  const [rowSelection, setRowSelection] = useState<MRT_RowSelectionState>({});
  const { startDate } = useFilterObjectContext<{ startDate: string }>();
  const { onUpdateFilterObject } = useAPIFilterContext();
  const { data } = useListDestination({
    deptNo: destinationType,
    limit: 100,
    page: 1,
    startDate: formatDate(startDate, DATE_FORMAT_API),
  });

  useEffect(() => {
    setRowSelection({});
  }, [destinationType]);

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
        return <DetailDestination row={row.original} destinationType={destinationType} />;
      }}
      muiTableBodyRowProps={({ row }) => {
        return {
          onClick: () => {
            if (Object.keys(rowSelection).includes(row.id)) {
              return;
            }

            onUpdateFilterObject({ destinationId: row.original.destinationId });

            setRowSelection((prev) => ({
              [row.id]: !prev[row.id],
            }));
          },
          selected: rowSelection[row.id],
        };
      }}
      state={{ rowSelection }}
      muiTableContainerProps={{
        sx: { maxHeight: 'calc(100vh - 340px)' },
      }}
      enableSorting={false}
    />
  );
};

const DetailDestination = ({
  row,
  destinationType,
}: {
  row: Destination;
  destinationType: DestinationEnum;
}) => {
  const { startDate } = useFilterObjectContext<{ startDate: string }>();

  const { data } = useListDestination({
    deptNo: destinationType,
    limit: 100,
    page: 1,
    startDate: formatDate(startDate, DATE_FORMAT_API),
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
